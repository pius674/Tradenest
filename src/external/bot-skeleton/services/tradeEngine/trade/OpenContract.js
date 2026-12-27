import { getRoundedNumber } from '@/components/shared';
import { api_base } from '../../api/api-base';
import { contract as broadcastContract, contractStatus } from '../utils/broadcast';
import { openContractReceived, sell } from './state/actions';

// The new Deriv API sends amounts as text and calls the spots entry_spot / exit_spot.
// Convert them to the names and number types the rest of the bot expects.
const normaliseContract = raw => {
    if (!raw) return raw;
    const contract = { ...raw };
    ['buy_price', 'sell_price', 'bid_price', 'payout', 'profit', 'profit_percentage'].forEach(key => {
        if (contract[key] !== undefined && contract[key] !== null) contract[key] = Number(contract[key]);
    });
    ['entry', 'exit'].forEach(side => {
        const spot = contract[`${side}_spot`];
        if (spot !== undefined && spot !== null) {
            contract[`${side}_tick`] ??= Number(spot);
            contract[`${side}_tick_display_value`] ??= String(spot);
        }
        contract[`${side}_tick_time`] ??= contract[`${side}_spot_time`];
    });
    return contract;
};

export default Engine =>
    class OpenContract extends Engine {
        observeOpenContract() {
            if (!api_base.api) return;
            const subscription = api_base.api.onMessage().subscribe(({ data }) => {
                if (data.msg_type === 'proposal_open_contract') {
                    const contract = normaliseContract(data.proposal_open_contract);

                    if (!contract || !this.expectedContractId(contract?.contract_id)) {
                        return;
                    }

                    this.setContractFlags(contract);

                    this.data.contract = contract;

                    broadcastContract({ accountID: api_base.account_info.loginid, ...contract });

                    if (this.isSold) {
                        this.contractId = '';
                        clearTimeout(this.transaction_recovery_timeout);
                        this.updateTotals(contract);
                        contractStatus({
                            id: 'contract.sold',
                            data: contract.transaction_ids.sell,
                            contract,
                        });

                        if (this.afterPromise) {
                            this.afterPromise();
                        }

                        this.store.dispatch(sell());
                    } else {
                        this.store.dispatch(openContractReceived());
                    }
                }
            });
            api_base.pushSubscription(subscription);
        }

        waitForAfter() {
            return new Promise(resolve => {
                this.afterPromise = resolve;
            });
        }

        setContractFlags(contract) {
            const { is_expired, is_valid_to_sell, is_sold, entry_tick } = contract;

            this.isSold = Boolean(is_sold);
            this.isSellAvailable = !this.isSold && Boolean(is_valid_to_sell);
            this.isExpired = Boolean(is_expired);
            this.hasEntryTick = Boolean(entry_tick);
        }

        expectedContractId(contractId) {
            return this.contractId && contractId === this.contractId;
        }

        getSellPrice() {
            const { bid_price: bidPrice, buy_price: buyPrice, currency } = this.data.contract;
            return getRoundedNumber(Number(bidPrice) - Number(buyPrice), currency);
        }
    };
