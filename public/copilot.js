/* TradeNest Entry Scanner: draggable circle that opens into a digit scanner. */
(() => {
  if (document.getElementById('pt-copilot')) return;
  const ALPHA = "<xml xmlns=\"https://developers.google.com/blockly/xml\" is_dbot=\"true\" collection=\"false\">\n  <variables>\n    <variable id=\"W4$:ZQCmEz#8+=4ysv5Y\">Loss</variable>\n    <variable id=\"j}8O`Vs+RJljIwPu-_:_\">Stake</variable>\n    <variable id=\"@1^Qc:ZmUG!!g,c$=~aV\">text</variable>\n    <variable id=\"b{,~*3*`%/Pc=9p^,|$P\">text1</variable>\n    <variable id=\"$hzv!Z_T7z5rRrLA{S5_\">text2</variable>\n    <variable id=\"mXtFswo{p,|%W1:V-$+r\">Target Profit</variable>\n    <variable id=\"%L?;380E6Lr^3b.%}t5Q\">stake 2</variable>\n    <variable id=\"dhpl!.uWBt`]RbJ4~liH\">text3</variable>\n    <variable id=\"MartingaleVar0000001\">Martingale</variable>\n  </variables>\n  <block type=\"trade_definition\" id=\"1#[S[W}OC|2oF#?r]!Q:\" deletable=\"false\" x=\"0\" y=\"110\">\n    <statement name=\"TRADE_OPTIONS\">\n      <block type=\"trade_definition_market\" id=\"PpTYCikO-Vl3xW7EvY;9\" deletable=\"false\" movable=\"false\">\n        <field name=\"MARKET_LIST\">synthetic_index</field>\n        <field name=\"SUBMARKET_LIST\">random_index</field>\n        <field name=\"SYMBOL_LIST\">R_100</field>\n        <next>\n          <block type=\"trade_definition_tradetype\" id=\"_]^,~{o$]3uX4sZ2OB!7\" deletable=\"false\" movable=\"false\">\n            <field name=\"TRADETYPECAT_LIST\">digits</field>\n            <field name=\"TRADETYPE_LIST\">evenodd</field>\n            <next>\n              <block type=\"trade_definition_contracttype\" id=\"ldtHR:/t$,8Y^%9yWwya\" deletable=\"false\" movable=\"false\">\n                <field name=\"TYPE_LIST\">DIGITEVEN</field>\n                <next>\n                  <block type=\"trade_definition_candleinterval\" id=\"f]S;-}9H6+#EPsfb+I4p\" deletable=\"false\" movable=\"false\">\n                    <field name=\"CANDLEINTERVAL_LIST\">60</field>\n                    <next>\n                      <block type=\"trade_definition_restartbuysell\" id=\"@;Mot_]u|gES)y_r./tC\" deletable=\"false\" movable=\"false\">\n                        <field name=\"TIME_MACHINE_ENABLED\">FALSE</field>\n                        <next>\n                          <block type=\"trade_definition_restartonerror\" id=\";T,;FM_tw4C;RFNRw)s.\" deletable=\"false\" movable=\"false\">\n                            <field name=\"RESTARTONERROR\">TRUE</field>\n                          </block>\n                        </next>\n                      </block>\n                    </next>\n                  </block>\n                </next>\n              </block>\n            </next>\n          </block>\n        </next>\n      </block>\n    </statement>\n    <statement name=\"INITIALIZATION\">\n      <block type=\"text_print\" id=\"Pc7|fxqq^GS#~E![)0:q\" disabled=\"true\">\n        <value name=\"TEXT\">\n          <shadow type=\"text\" id=\"%S~G_]0/Vd|W4l~tRg)~\">\n            <field name=\"TEXT\">Another Day Another Dollar \ud83d\udcb5\ud83e\udd73All The Best\ud83d\udcc8\ud83d\udcc9</field>\n          </shadow>\n        </value>\n        <next>\n          <block type=\"variables_set\" id=\"z18LL#EOuXV/ot~jOSwU\">\n            <field name=\"VAR\" id=\"W4$:ZQCmEz#8+=4ysv5Y\">Loss</field>\n            <value name=\"VALUE\">\n              <block type=\"math_number\" id=\"{TpcuVb,~K#zZ#}lS({J\">\n                <field name=\"NUM\">1000</field>\n              </block>\n            </value>\n            <next>\n              <block type=\"variables_set\" id=\"ijf@o:zVg0FT0y9nPa@Z\">\n                <field name=\"VAR\" id=\"mXtFswo{p,|%W1:V-$+r\">Target Profit</field>\n                <value name=\"VALUE\">\n                  <block type=\"math_number\" id=\"W.5F|X1T}Ki@]^K3PM34\">\n                    <field name=\"NUM\">500</field>\n                  </block>\n                </value>\n                <next>\n                  <block type=\"variables_set\" id=\"wi;LzooRcdm1?=@Ye^M#\">\n                    <field name=\"VAR\" id=\"j}8O`Vs+RJljIwPu-_:_\">Stake</field>\n                    <value name=\"VALUE\">\n                      <block type=\"math_number\" id=\"cwQn8]iJ[{izD*!JTkSu\">\n                        <field name=\"NUM\">50</field>\n                      </block>\n                    </value>\n                    <next>\n                      <block type=\"variables_set\" id=\"16+%3$HbUgg:saYjP={x\">\n                        <field name=\"VAR\" id=\"%L?;380E6Lr^3b.%}t5Q\">stake 2</field>\n                        <value name=\"VALUE\">\n                          <block type=\"math_number\" id=\"u6AbX[*ix9:/IqF)oh3^\">\n                            <field name=\"NUM\">50</field>\n                          </block>\n                        </value>\n                        <next>\n                          <block type=\"variables_set\" id=\"MartingaleSet0000001\">\n                            <field name=\"VAR\" id=\"MartingaleVar0000001\">Martingale</field>\n                            <value name=\"VALUE\">\n                              <block type=\"math_number\" id=\"MartingaleNum0000001\">\n                                <field name=\"NUM\">1</field>\n                              </block>\n                            </value>\n                          </block>\n                        </next>\n                      </block>\n                    </next>\n                  </block>\n                </next>\n              </block>\n            </next>\n          </block>\n        </next>\n      </block>\n    </statement>\n    <statement name=\"SUBMARKET\">\n      <block type=\"trade_definition_tradeoptions\" id=\"dA;i2c-MQZh`.8w6fUe/\">\n        <mutation xmlns=\"http://www.w3.org/1999/xhtml\" has_first_barrier=\"false\" has_second_barrier=\"false\" has_prediction=\"false\"></mutation>\n        <field name=\"DURATIONTYPE_LIST\">t</field>\n        <value name=\"DURATION\">\n          <block type=\"math_number\" id=\"qU{[-V%m3ny@0kgleWfI\">\n            <field name=\"NUM\">1</field>\n          </block>\n        </value>\n        <value name=\"AMOUNT\">\n          <block type=\"variables_get\" id=\"6)tVmK)kNQZEld*g:FEZ\">\n            <field name=\"VAR\" id=\"j}8O`Vs+RJljIwPu-_:_\">Stake</field>\n          </block>\n        </value>\n      </block>\n    </statement>\n  </block>\n  <block type=\"during_purchase\" id=\"WK;)4B%_3F6e;^`*1U/U\" collapsed=\"true\" x=\"714\" y=\"110\"></block>\n  <block type=\"after_purchase\" id=\";N+NF2Y^)C.@z-}-]O]U\" x=\"714\" y=\"256\">\n    <statement name=\"AFTERPURCHASE_STACK\">\n      <block type=\"controls_if\" id=\"QX}izG@:OQMRc%H9J)|,\">\n        <mutation xmlns=\"http://www.w3.org/1999/xhtml\" else=\"1\"></mutation>\n        <value name=\"IF0\">\n          <block type=\"contract_check_result\" id=\"~|?GP~1]PS-W-(BaZ`y#\">\n            <field name=\"CHECK_RESULT\">win</field>\n          </block>\n        </value>\n        <statement name=\"DO0\">\n          <block type=\"text_join\" id=\"cxa;1c)P7!nP#V39TeSl\">\n            <field name=\"VARIABLE\" id=\"@1^Qc:ZmUG!!g,c$=~aV\">text</field>\n            <statement name=\"STACK\">\n              <block type=\"text_statement\" id=\"WDJxL+;fE2o[$x_=uHAE\">\n                <value name=\"TEXT\">\n                  <shadow type=\"text\" id=\"B2l.r889*+o^nDz,GB3O\">\n                    <field name=\"TEXT\"></field>\n                  </shadow>\n                  <block type=\"text\" id=\":eOVX;TQ^qkW6Bt2}35N\">\n                    <field name=\"TEXT\">Good Job\ud83e\udd11 Won it\ud83d\udca5\ud83e\udd73\ud83d\udca5\ud83c\udf89\u2714\ufe0f</field>\n                  </block>\n                </value>\n                <next>\n                  <block type=\"text_statement\" id=\"aGZ5s+OVU5Ag(K%H{@c|\">\n                    <value name=\"TEXT\">\n                      <shadow type=\"text\" id=\"@:jEjHr}|NQugAHW%*de\">\n                        <field name=\"TEXT\"></field>\n                      </shadow>\n                      <block type=\"read_details\" id=\"02s-yT%-?rQ2mBpNUYoS\">\n                        <field name=\"DETAIL_INDEX\">4</field>\n                      </block>\n                    </value>\n                  </block>\n                </next>\n              </block>\n            </statement>\n            <next>\n              <block type=\"notify\" id=\"gT~?^F77@Q]bTT](}ld5\">\n                <field name=\"NOTIFICATION_TYPE\">success</field>\n                <field name=\"NOTIFICATION_SOUND\">earned-money</field>\n                <value name=\"MESSAGE\">\n                  <block type=\"variables_get\" id=\"u#+LitNgn3t|e`(OF)m8\">\n                    <field name=\"VAR\" id=\"@1^Qc:ZmUG!!g,c$=~aV\">text</field>\n                  </block>\n                </value>\n                <next>\n                  <block type=\"variables_set\" id=\"zHPO,uV(Y91Ai:y(TZbl\">\n                    <field name=\"VAR\" id=\"j}8O`Vs+RJljIwPu-_:_\">Stake</field>\n                    <value name=\"VALUE\">\n                      <block type=\"variables_get\" id=\"Qdq[CCcf9hitG)C7!DPa\">\n                        <field name=\"VAR\" id=\"%L?;380E6Lr^3b.%}t5Q\">stake 2</field>\n                      </block>\n                    </value>\n                  </block>\n                </next>\n              </block>\n            </next>\n          </block>\n        </statement>\n        <statement name=\"ELSE\">\n          <block type=\"text_join\" id=\"/@|sJ@o1kY[.:l4Qim!2\">\n            <field name=\"VARIABLE\" id=\"b{,~*3*`%/Pc=9p^,|$P\">text1</field>\n            <statement name=\"STACK\">\n              <block type=\"text_statement\" id=\"O|:m|2pOokz/Zo{DFvaC\">\n                <value name=\"TEXT\">\n                  <shadow type=\"text\" id=\"]yExvue[r}N|e+!F7sXN\">\n                    <field name=\"TEXT\"></field>\n                  </shadow>\n                  <block type=\"text\" id=\"{7!*zMmQB3xow[eg`1;E\">\n                    <field name=\"TEXT\">sorry we lost but we will win\ud83d\ude4f</field>\n                  </block>\n                </value>\n                <next>\n                  <block type=\"text_statement\" id=\"VdemyKnjcku?6g2q)o;0\">\n                    <value name=\"TEXT\">\n                      <shadow type=\"text\" id=\"mAlm31JJ`.4Rg.]`[;hD\">\n                        <field name=\"TEXT\"></field>\n                      </shadow>\n                      <block type=\"math_single\" id=\"[%Rp4+?.(YT),,o(rCVm\">\n                        <field name=\"OP\">ABS</field>\n                        <value name=\"NUM\">\n                          <shadow type=\"math_number\" id=\"s8(9Qdw+xyQ#*XrFhyA7\">\n                            <field name=\"NUM\">9</field>\n                          </shadow>\n                          <block type=\"read_details\" id=\"rZPoo`Y%!efplaDJe.;T\">\n                            <field name=\"DETAIL_INDEX\">4</field>\n                          </block>\n                        </value>\n                      </block>\n                    </value>\n                  </block>\n                </next>\n              </block>\n            </statement>\n            <next>\n              <block type=\"notify\" id=\"tr;Z_1+c!rRqGCF)P,ec\">\n                <field name=\"NOTIFICATION_TYPE\">warn</field>\n                <field name=\"NOTIFICATION_SOUND\">error</field>\n                <value name=\"MESSAGE\">\n                  <block type=\"variables_get\" id=\"35**c]q@na$@E9k82?e(\">\n                    <field name=\"VAR\" id=\"b{,~*3*`%/Pc=9p^,|$P\">text1</field>\n                  </block>\n                </value>\n                <next>\n                  <block type=\"variables_set\" id=\"cI81oI?|6Rlv@YIO)$T^\">\n                    <field name=\"VAR\" id=\"j}8O`Vs+RJljIwPu-_:_\">Stake</field>\n                    <value name=\"VALUE\">\n                      <block type=\"math_arithmetic\" id=\"MartMul00000000001\">\n                        <field name=\"OP\">MULTIPLY</field>\n                        <value name=\"A\">\n                          <shadow type=\"math_number\" id=\"MartShA000000000001\">\n                            <field name=\"NUM\">1</field>\n                          </shadow>\n                          <block type=\"variables_get\" id=\"MartGetStake00001\">\n                            <field name=\"VAR\" id=\"j}8O`Vs+RJljIwPu-_:_\">Stake</field>\n                          </block>\n                        </value>\n                        <value name=\"B\">\n                          <shadow type=\"math_number\" id=\"MartShB000000000001\">\n                            <field name=\"NUM\">2</field>\n                          </shadow>\n                          <block type=\"variables_get\" id=\"MartGetMult000001\">\n                            <field name=\"VAR\" id=\"MartingaleVar0000001\">Martingale</field>\n                          </block>\n                        </value>\n                      </block>\n                    </value>\n                    <next>\n                      <block type=\"controls_if\" id=\"{AKD%4?DSJiCYZh}k3Gu\">\n                        <value name=\"IF0\">\n                          <block type=\"logic_compare\" id=\"eL(1yq:c##Ul,d].lPc.\">\n                            <field name=\"OP\">GTE</field>\n                            <value name=\"A\">\n                              <block type=\"math_single\" id=\"(kh8:cv/x_6A/IaQg@lU\">\n                                <field name=\"OP\">ABS</field>\n                                <value name=\"NUM\">\n                                  <shadow type=\"math_number\" id=\"wm-2T5L~}O[$0k.(n1i[\">\n                                    <field name=\"NUM\">9</field>\n                                  </shadow>\n                                  <block type=\"read_details\" id=\"^a9yD{/-56r=R2!qec76\">\n                                    <field name=\"DETAIL_INDEX\">4</field>\n                                  </block>\n                                </value>\n                              </block>\n                            </value>\n                            <value name=\"B\">\n                              <block type=\"variables_get\" id=\"|JZc!Xh{!|vEFgn[:Vi=\">\n                                <field name=\"VAR\" id=\"W4$:ZQCmEz#8+=4ysv5Y\">Loss</field>\n                              </block>\n                            </value>\n                          </block>\n                        </value>\n                        <statement name=\"DO0\">\n                          <block type=\"variables_set\" id=\"YGQL7nDsy{fSD/K2dn*H\">\n                            <field name=\"VAR\" id=\"j}8O`Vs+RJljIwPu-_:_\">Stake</field>\n                            <value name=\"VALUE\">\n                              <block type=\"variables_get\" id=\"l:KzQPQF]UK~zqAplRhn\">\n                                <field name=\"VAR\" id=\"%L?;380E6Lr^3b.%}t5Q\">stake 2</field>\n                              </block>\n                            </value>\n                          </block>\n                        </statement>\n                      </block>\n                    </next>\n                  </block>\n                </next>\n              </block>\n            </next>\n          </block>\n        </statement>\n        <next>\n          <block type=\"text_join\" id=\"X.~qn#+|?/3Zjt[XD5EV\">\n            <field name=\"VARIABLE\" id=\"$hzv!Z_T7z5rRrLA{S5_\">text2</field>\n            <statement name=\"STACK\">\n              <block type=\"text_statement\" id=\"NXZSZ~NJir^r|k?Lz2s5\">\n                <value name=\"TEXT\">\n                  <shadow type=\"text\" id=\"g8;~:CD6akaMg$^bkep4\">\n                    <field name=\"TEXT\"></field>\n                  </shadow>\n                  <block type=\"text\" id=\"9/O.T92/ES(uDTn^1kz$\">\n                    <field name=\"TEXT\">Total Profit: </field>\n                  </block>\n                </value>\n                <next>\n                  <block type=\"text_statement\" id=\"G[uC#-GbY-,aiTZ(#t-p\">\n                    <value name=\"TEXT\">\n                      <shadow type=\"text\" id=\"}hs:WU@.$Crhj%4`^wC]\">\n                        <field name=\"TEXT\"></field>\n                      </shadow>\n                      <block type=\"total_profit\" id=\"A*4_}Zz=K?VbeQnl#%Kf\"></block>\n                    </value>\n                  </block>\n                </next>\n              </block>\n            </statement>\n            <next>\n              <block type=\"notify\" id=\"hyxv0z|jtu7_19-2FV_z\">\n                <field name=\"NOTIFICATION_TYPE\">info</field>\n                <field name=\"NOTIFICATION_SOUND\">silent</field>\n                <value name=\"MESSAGE\">\n                  <block type=\"variables_get\" id=\"o2iLiB},6f@n!nv,k.?-\">\n                    <field name=\"VAR\" id=\"$hzv!Z_T7z5rRrLA{S5_\">text2</field>\n                  </block>\n                </value>\n                <next>\n                  <block type=\"controls_if\" id=\"vMERE88|zg2c=#/]$?xV\">\n                    <mutation xmlns=\"http://www.w3.org/1999/xhtml\" else=\"1\"></mutation>\n                    <value name=\"IF0\">\n                      <block type=\"logic_compare\" id=\"4jp7,@;t-VaiB*A{O(9q\">\n                        <field name=\"OP\">LT</field>\n                        <value name=\"A\">\n                          <block type=\"total_profit\" id=\"r%cgq[P,hb6N5v|!=G[8\"></block>\n                        </value>\n                        <value name=\"B\">\n                          <block type=\"variables_get\" id=\"ac^:@t9)Y=jl[3*-kNn1\">\n                            <field name=\"VAR\" id=\"mXtFswo{p,|%W1:V-$+r\">Target Profit</field>\n                          </block>\n                        </value>\n                      </block>\n                    </value>\n                    <statement name=\"DO0\">\n                      <block type=\"trade_again\" id=\"oMzV#w4Ry*oj!34)iD].\"></block>\n                    </statement>\n                    <statement name=\"ELSE\">\n                      <block type=\"text_join\" id=\"~o{YMg~H?$M}!W[vI%y}\">\n                        <field name=\"VARIABLE\" id=\"dhpl!.uWBt`]RbJ4~liH\">text3</field>\n                        <statement name=\"STACK\">\n                          <block type=\"text_statement\" id=\"YPV,lNcN%Vap|rZ)@/N2\">\n                            <value name=\"TEXT\">\n                              <shadow type=\"text\" id=\"A0}a/?5#c,_C*;n^.vBh\">\n                                <field name=\"TEXT\"></field>\n                              </shadow>\n                              <block type=\"text\" id=\"2/zpBXMK9%3EU%zRS;De\">\n                                <field name=\"TEXT\">Dollar Printer strategy worked ! \ud83c\udf89\ud83c\udf89\ud83d\udca5Congratulations \ud83e\udd73</field>\n                              </block>\n                            </value>\n                            <next>\n                              <block type=\"text_statement\" id=\"^SsViN3H:V01#3mtJ4uk\">\n                                <value name=\"TEXT\">\n                                  <shadow type=\"text\" id=\"=jqugB8Z#s8/lcxTlnfW\">\n                                    <field name=\"TEXT\"></field>\n                                  </shadow>\n                                  <block type=\"total_profit\" id=\"+uL(kE?0jtR;RQ;c4{cf\"></block>\n                                </value>\n                              </block>\n                            </next>\n                          </block>\n                        </statement>\n                        <next>\n                          <block type=\"text_print\" id=\"(,C,R)s#t_?6r5t]Ge?4\">\n                            <value name=\"TEXT\">\n                              <shadow type=\"text\" id=\"1|*c)7ZA{i]HNG(rm@-3\">\n                                <field name=\"TEXT\">abc</field>\n                              </shadow>\n                              <block type=\"variables_get\" id=\"MUjP0tO@K*^.VdFCupAR\">\n                                <field name=\"VAR\" id=\"dhpl!.uWBt`]RbJ4~liH\">text3</field>\n                              </block>\n                            </value>\n                          </block>\n                        </next>\n                      </block>\n                    </statement>\n                  </block>\n                </next>\n              </block>\n            </next>\n          </block>\n        </next>\n      </block>\n    </statement>\n  </block>\n  <block type=\"before_purchase\" id=\"%qFO+D9Q]cuaBo{alwAM\" collapsed=\"true\" deletable=\"false\" x=\"0\" y=\"1016\">\n    <statement name=\"BEFOREPURCHASE_STACK\">\n      <block type=\"purchase\" id=\"ntmp=s5BHO$*yKqzk8y`\">\n        <field name=\"PURCHASE_LIST\">DIGITEVEN</field>\n      </block>\n    </statement>\n  </block>\n  <block type=\"math_number\" id=\",jHRAJUBxLfGJ1lWi7*4\" disabled=\"true\" x=\"0\" y=\"1848\">\n    <field name=\"NUM\">5</field>\n  </block>\n  <block type=\"text\" id=\"ALO@+9VQ~b]-Hi_.KBB3\" collapsed=\"true\" disabled=\"true\" x=\"0\" y=\"1936\">\n    <field name=\"TEXT\">Expert  Speed Bot</field>\n  </block>\n</xml>";
  const BANDWAGON = "<xml xmlns=\"https://developers.google.com/blockly/xml\" is_dbot=\"true\" collection=\"false\">\n  <variables>\n    <variable id=\"is-FMy]az2Q0g8j+I|5%\">Initial Stake</variable>\n    <variable id=\"kaNuTZZg#6WA.4h*oV^=\">Search Number</variable>\n    <variable id=\"L@/b)sz/N}%09a72BPX;\">Stake</variable>\n    <variable id=\"TpR#!@ZaN:g6gvsyAgHw\">Loop Stop</variable>\n    <variable id=\"|Ag{[(Qw/K$g1v=k)zNh\">Take Profit</variable>\n    <variable id=\"}*MNxllM3c9!0uB?hOIJ\">Loss Counter</variable>\n    <variable id=\"c5=hz$~!=]^.)CA:21Zd\">Martangle</variable>\n    <variable id=\"@7pxLkEz/75LSO#VsML4\">text</variable>\n    <variable id=\"hDB4@j9Hjq|k22cn(/2d\">Martangle Level</variable>\n  </variables>\n  <block type=\"trade_definition\" id=\"A#/;j,6f#0U+1=7ki!yj\" deletable=\"false\" x=\"0\" y=\"110\">\n    <statement name=\"TRADE_OPTIONS\">\n      <block type=\"trade_definition_market\" id=\"0ELN3?|#ps4EznJW[wVy\" deletable=\"false\" movable=\"false\">\n        <field name=\"MARKET_LIST\">synthetic_index</field>\n        <field name=\"SUBMARKET_LIST\">random_index</field>\n        <field name=\"SYMBOL_LIST\">1HZ10V</field>\n        <next>\n          <block type=\"trade_definition_tradetype\" id=\"7XER:rs*DLM{4#?`]WL(\" deletable=\"false\" movable=\"false\">\n            <field name=\"TRADETYPECAT_LIST\">digits</field>\n            <field name=\"TRADETYPE_LIST\">overunder</field>\n            <next>\n              <block type=\"trade_definition_contracttype\" id=\"M;#hw*QCtpdU/aI@JuW.\" deletable=\"false\" movable=\"false\">\n                <field name=\"TYPE_LIST\">both</field>\n                <next>\n                  <block type=\"trade_definition_candleinterval\" id=\"(zk[8HvV{m/E!b`4h.pI\" deletable=\"false\" movable=\"false\">\n                    <field name=\"CANDLEINTERVAL_LIST\">60</field>\n                    <next>\n                      <block type=\"trade_definition_restartbuysell\" id=\"(p_/[v`wG3a+kxi/|zH|\" deletable=\"false\" movable=\"false\">\n                        <field name=\"TIME_MACHINE_ENABLED\">FALSE</field>\n                        <next>\n                          <block type=\"trade_definition_restartonerror\" id=\"gWB7E75:@%A{2I3G,LEQ\" deletable=\"false\" movable=\"false\">\n                            <field name=\"RESTARTONERROR\">TRUE</field>\n                          </block>\n                        </next>\n                      </block>\n                    </next>\n                  </block>\n                </next>\n              </block>\n            </next>\n          </block>\n        </next>\n      </block>\n    </statement>\n    <statement name=\"INITIALIZATION\">\n      <block type=\"text_print\" id=\"/HsopA@PX,htTL$fu_U(\">\n        <value name=\"TEXT\">\n          <shadow type=\"text\" id=\"9JK72bP}O!T__qA6IaZx\">\n            <field name=\"TEXT\">&#9;Updated Bandwagon Bot (With Entry Point)</field>\n          </shadow>\n        </value>\n        <next>\n          <block type=\"variables_set\" id=\"{)Sj!A,7AMu7#7Ipm`f_\">\n            <field name=\"VAR\" id=\"kaNuTZZg#6WA.4h*oV^=\">Search Number</field>\n            <comment pinned=\"false\" h=\"80\" w=\"160\">Add the number that will be used as the entry point here</comment>\n            <value name=\"VALUE\">\n              <block type=\"math_number\" id=\"VU,kPEt(=fSvz`!,~%Xg\">\n                <field name=\"NUM\">4</field>\n              </block>\n            </value>\n            <next>\n              <block type=\"variables_set\" id=\"~V7e1m3KG|r8(6Z}kEYO\">\n                <field name=\"VAR\" id=\"L@/b)sz/N}%09a72BPX;\">Stake</field>\n                <value name=\"VALUE\">\n                  <block type=\"math_number\" id=\"NXTESPL-dgp,uEC?MS{L\">\n                    <field name=\"NUM\">20</field>\n                  </block>\n                </value>\n                <next>\n                  <block type=\"variables_set\" id=\"yHqo22iH_xRzc,vSq^r]\">\n                    <field name=\"VAR\" id=\"c5=hz$~!=]^.)CA:21Zd\">Martangle</field>\n                    <value name=\"VALUE\">\n                      <block type=\"math_number\" id=\"Ho(2Mt~+G07UT|gMt.7)\">\n                        <field name=\"NUM\">2</field>\n                      </block>\n                    </value>\n                    <next>\n                      <block type=\"variables_set\" id=\"suyO~vvnT3;Q(:E-pBQ7\">\n                        <field name=\"VAR\" id=\"|Ag{[(Qw/K$g1v=k)zNh\">Take Profit</field>\n                        <value name=\"VALUE\">\n                          <block type=\"math_number\" id=\"uJG:nXJwJz3pqsI%as9n\">\n                            <field name=\"NUM\">200</field>\n                          </block>\n                        </value>\n                        <next>\n                          <block type=\"variables_set\" id=\"V^l4B)1rr18uay7t|#y]\">\n                            <field name=\"VAR\" id=\"hDB4@j9Hjq|k22cn(/2d\">Martangle Level</field>\n                            <value name=\"VALUE\">\n                              <block type=\"math_number\" id=\"iy7vhkZMo!$WjGePxUnp\">\n                                <field name=\"NUM\">4</field>\n                              </block>\n                            </value>\n                            <next>\n                              <block type=\"procedures_callnoreturn\" id=\"XMO2MzT*^{vwKr:92jxI\">\n                                <mutation xmlns=\"http://www.w3.org/1999/xhtml\" name=\"Start Info\"></mutation>\n                                <data>+)Jp]R`$09C.V156kM~(</data>\n                              </block>\n                            </next>\n                          </block>\n                        </next>\n                      </block>\n                    </next>\n                  </block>\n                </next>\n              </block>\n            </next>\n          </block>\n        </next>\n      </block>\n    </statement>\n    <statement name=\"SUBMARKET\">\n      <block type=\"controls_whileUntil\" id=\"JmN`%0FI|Tj}~EJJW8v,\" collapsed=\"true\">\n        <field name=\"MODE\">UNTIL</field>\n        <value name=\"BOOL\">\n          <block type=\"logic_compare\" id=\"$`8;9;,@0hU9Tazn.hBz\">\n            <field name=\"OP\">EQ</field>\n            <value name=\"A\">\n              <block type=\"variables_get\" id=\"Q$n#81Q?QrsjLO*Z*9ta\">\n                <field name=\"VAR\" id=\"TpR#!@ZaN:g6gvsyAgHw\">Loop Stop</field>\n              </block>\n            </value>\n            <value name=\"B\">\n              <block type=\"logic_boolean\" id=\"=gx3N:10By9=w2g!}XK_\">\n                <field name=\"BOOL\">TRUE</field>\n              </block>\n            </value>\n          </block>\n        </value>\n        <statement name=\"DO\">\n          <block type=\"timeout\" id=\"hE!54w{MwB3`Cye+%]EP\">\n            <statement name=\"TIMEOUTSTACK\">\n              <block type=\"controls_if\" id=\"NOQZD!PgXK@$-n^?GZ8v\">\n                <value name=\"IF0\">\n                  <block type=\"logic_compare\" id=\"T0y1@Y/_5W.iObAP_b1d\">\n                    <field name=\"OP\">EQ</field>\n                    <value name=\"A\">\n                      <block type=\"lists_getIndex\" id=\"Bw]PXul)+_yyLVF2Fk2n\">\n                        <mutation xmlns=\"http://www.w3.org/1999/xhtml\" statement=\"false\" at=\"true\"></mutation>\n                        <field name=\"MODE\">GET</field>\n                        <field name=\"WHERE\">FROM_END</field>\n                        <value name=\"VALUE\">\n                          <block type=\"lastDigitList\" id=\"BB2CurDigList0000001\"></block>\n                        </value>\n                        <value name=\"AT\">\n                          <block type=\"math_number\" id=\"BB2CurDigAt00000001\">\n                            <field name=\"NUM\">1</field>\n                          </block>\n                        </value>\n                      </block>\n                    </value>\n                    <value name=\"B\">\n                      <block type=\"variables_get\" id=\"Gv_4+.M7MSHbNfm5O2?4\">\n                        <field name=\"VAR\" id=\"kaNuTZZg#6WA.4h*oV^=\">Search Number</field>\n                      </block>\n                    </value>\n                  </block>\n                </value>\n                <statement name=\"DO0\">\n                  <block type=\"variables_set\" id=\"*Qh5_G%p}sMPp~,9QA1)\">\n                    <field name=\"VAR\" id=\"TpR#!@ZaN:g6gvsyAgHw\">Loop Stop</field>\n                    <value name=\"VALUE\">\n                      <block type=\"logic_boolean\" id=\"+z#:!!wOB,?eU9Z53e)_\">\n                        <field name=\"BOOL\">TRUE</field>\n                      </block>\n                    </value>\n                  </block>\n                </statement>\n                <next>\n                  <block type=\"text_join\" id=\"k?ERE3q]yFU:nu^nE`,~\">\n                    <field name=\"VARIABLE\" id=\"@7pxLkEz/75LSO#VsML4\">text</field>\n                    <statement name=\"STACK\">\n                      <block type=\"text_statement\" id=\"c+3L$@]kOWjA{9]p~0Lk\">\n                        <value name=\"TEXT\">\n                          <shadow type=\"text\" id=\"$wPqc0-c8PJ`oM:Pd1pM\">\n                            <field name=\"TEXT\">TICK </field>\n                          </shadow>\n                        </value>\n                        <next>\n                          <block type=\"text_statement\" id=\"S:R:}b3yF{U7+Mpt`kB(\">\n                            <value name=\"TEXT\">\n                              <shadow type=\"text\" id=\"y/erE$g:kpF9z[qhYcBP\">\n                                <field name=\"TEXT\"></field>\n                              </shadow>\n                              <block type=\"tick\" id=\"Yd(Knfzri2I@,@lb[|tU\"></block>\n                            </value>\n                          </block>\n                        </next>\n                      </block>\n                    </statement>\n                    <next>\n                      <block type=\"notify\" id=\":YNEsXX}^?l2TICEj(@|\">\n                        <field name=\"NOTIFICATION_TYPE\">info</field>\n                        <field name=\"NOTIFICATION_SOUND\">silent</field>\n                        <value name=\"MESSAGE\">\n                          <shadow type=\"text\" id=\"#8Vmk-C%,fvsXp;#)q.`\">\n                            <field name=\"TEXT\">abc</field>\n                          </shadow>\n                          <block type=\"variables_get\" id=\"=je]Z3IdKX8p!#E_cuZ_\">\n                            <field name=\"VAR\" id=\"@7pxLkEz/75LSO#VsML4\">text</field>\n                          </block>\n                        </value>\n                      </block>\n                    </next>\n                  </block>\n                </next>\n              </block>\n            </statement>\n            <value name=\"SECONDS\">\n              <block type=\"math_number\" id=\"d?Gm~jz:U2U5mu#U)DM,\">\n                <field name=\"NUM\">1</field>\n              </block>\n            </value>\n          </block>\n        </statement>\n        <next>\n          <block type=\"trade_definition_tradeoptions\" id=\"ZX}~CNjTLNB`G}x2}_$8\">\n            <mutation xmlns=\"http://www.w3.org/1999/xhtml\" has_first_barrier=\"false\" has_second_barrier=\"false\" has_prediction=\"true\"></mutation>\n            <field name=\"DURATIONTYPE_LIST\">t</field>\n            <value name=\"DURATION\">\n              <shadow type=\"math_number_positive\" id=\"cIkks,]*FLjcfZb2crUZ\">\n                <field name=\"NUM\">1</field>\n              </shadow>\n            </value>\n            <value name=\"AMOUNT\">\n              <shadow type=\"math_number_positive\" id=\"2g`WGIcgV/XT+J-vXw34\">\n                <field name=\"NUM\">1</field>\n              </shadow>\n              <block type=\"variables_get\" id=\"jXlZ2R)![);/:3VaXFDa\">\n                <field name=\"VAR\" id=\"L@/b)sz/N}%09a72BPX;\">Stake</field>\n              </block>\n            </value>\n            <value name=\"PREDICTION\">\n              <shadow type=\"math_number_positive\" id=\"E6Jm:qL5(@mB?t@~f3Cn\" inline=\"true\">\n                <field name=\"NUM\">1</field>\n              </shadow>\n            </value>\n          </block>\n        </next>\n      </block>\n    </statement>\n  </block>\n  <block type=\"after_purchase\" id=\"(^qi7LaqxU`[;j[JOf%`\" x=\"714\" y=\"110\">\n    <statement name=\"AFTERPURCHASE_STACK\">\n      <block type=\"controls_if\" id=\"(_A)U})Z#q1M-|1NWArN\" collapsed=\"true\">\n        <mutation xmlns=\"http://www.w3.org/1999/xhtml\" else=\"1\"></mutation>\n        <value name=\"IF0\">\n          <block type=\"logic_compare\" id=\"#Wtl;*Jf6q~|KaUWHb9P\">\n            <field name=\"OP\">GTE</field>\n            <value name=\"A\">\n              <block type=\"total_profit\" id=\"e#nxa]-4OpAT9HuGgUN3\"></block>\n            </value>\n            <value name=\"B\">\n              <block type=\"variables_get\" id=\"@/KbtsDZiHT,3TF7wdK-\">\n                <field name=\"VAR\" id=\"|Ag{[(Qw/K$g1v=k)zNh\">Take Profit</field>\n              </block>\n            </value>\n          </block>\n        </value>\n        <statement name=\"DO0\">\n          <block type=\"text_print\" id=\"@v8WcZ||FY{FUP`StW!0\">\n            <value name=\"TEXT\">\n              <shadow type=\"text\" id=\"*vK$Q8+#c6JRxl3uiL#K\">\n                <field name=\"TEXT\">Your Target Profit has reached</field>\n              </shadow>\n            </value>\n          </block>\n        </statement>\n        <statement name=\"ELSE\">\n          <block type=\"controls_if\" id=\",%V@C))a-7h$1iVQ3.]l\">\n            <mutation xmlns=\"http://www.w3.org/1999/xhtml\" else=\"1\"></mutation>\n            <value name=\"IF0\">\n              <block type=\"contract_check_result\" id=\"`3UmoRHO^YE_^CfmrKIR\">\n                <field name=\"CHECK_RESULT\">win</field>\n              </block>\n            </value>\n            <statement name=\"DO0\">\n              <block type=\"variables_set\" id=\"F,6Wc#FQwt!kT](pd#PP\">\n                <field name=\"VAR\" id=\"L@/b)sz/N}%09a72BPX;\">Stake</field>\n                <value name=\"VALUE\">\n                  <block type=\"variables_get\" id=\"=aOe[T_mV#.iZR6n3Oj,\">\n                    <field name=\"VAR\" id=\"is-FMy]az2Q0g8j+I|5%\">Initial Stake</field>\n                  </block>\n                </value>\n                <next>\n                  <block type=\"variables_set\" id=\"{@qZzwvD_ZkcI1]hwX;]\">\n                    <field name=\"VAR\" id=\"}*MNxllM3c9!0uB?hOIJ\">Loss Counter</field>\n                    <value name=\"VALUE\">\n                      <block type=\"math_number\" id=\"~*ww`$9L%U4DJVw[kHmN\">\n                        <field name=\"NUM\">1</field>\n                      </block>\n                    </value>\n                  </block>\n                </next>\n              </block>\n            </statement>\n            <statement name=\"ELSE\">\n              <block type=\"variables_set\" id=\"T@*tC_F%5zGGgH(O:tY?\">\n                <field name=\"VAR\" id=\"L@/b)sz/N}%09a72BPX;\">Stake</field>\n                <value name=\"VALUE\">\n                  <block type=\"math_arithmetic\" id=\"aEc8P{YMMpv,z(bO_)bC\">\n                    <field name=\"OP\">MULTIPLY</field>\n                    <value name=\"A\">\n                      <shadow type=\"math_number\" id=\";RTPO!3?{1w6v/Z4-zXi\">\n                        <field name=\"NUM\">1</field>\n                      </shadow>\n                      <block type=\"variables_get\" id=\"@d#A^[KvZ=6;4ar1LEa^\">\n                        <field name=\"VAR\" id=\"L@/b)sz/N}%09a72BPX;\">Stake</field>\n                      </block>\n                    </value>\n                    <value name=\"B\">\n                      <shadow type=\"math_number\" id=\"L]Yfa.JY*IZnaX9yE[OE\">\n                        <field name=\"NUM\">1</field>\n                      </shadow>\n                      <block type=\"variables_get\" id=\"VSLc}/Gpb/:4L;z~kx#_\">\n                        <field name=\"VAR\" id=\"c5=hz$~!=]^.)CA:21Zd\">Martangle</field>\n                      </block>\n                    </value>\n                  </block>\n                </value>\n                <next>\n                  <block type=\"math_change\" id=\"?OO7~}!8Z#f!W3-KKyrp\">\n                    <field name=\"VAR\" id=\"}*MNxllM3c9!0uB?hOIJ\">Loss Counter</field>\n                    <value name=\"DELTA\">\n                      <shadow type=\"math_number\" id=\"Nfk!b}|C({UT-Ts_6h)i\">\n                        <field name=\"NUM\">1</field>\n                      </shadow>\n                    </value>\n                  </block>\n                </next>\n              </block>\n            </statement>\n            <next>\n              <block type=\"controls_if\" id=\"UOKz}RDU=M2^k.xBaPH4\">\n                <mutation xmlns=\"http://www.w3.org/1999/xhtml\" else=\"1\"></mutation>\n                <value name=\"IF0\">\n                  <block type=\"logic_compare\" id=\"=5MoaWNP)5([A~*uw31{\">\n                    <field name=\"OP\">LTE</field>\n                    <value name=\"A\">\n                      <block type=\"variables_get\" id=\"xA4,?^|k01SmT^]E*]C[\">\n                        <field name=\"VAR\" id=\"}*MNxllM3c9!0uB?hOIJ\">Loss Counter</field>\n                      </block>\n                    </value>\n                    <value name=\"B\">\n                      <block type=\"variables_get\" id=\"@$j93e2dRL+SPvrSFb`?\">\n                        <field name=\"VAR\" id=\"hDB4@j9Hjq|k22cn(/2d\">Martangle Level</field>\n                      </block>\n                    </value>\n                  </block>\n                </value>\n                <statement name=\"DO0\">\n                  <block type=\"trade_again\" id=\"tb|5z)8[MTxNZ`:%-k+e\"></block>\n                </statement>\n                <statement name=\"ELSE\">\n                  <block type=\"text_print\" id=\"lb%I;S7+@Kl%=)%#|H?-\">\n                    <value name=\"TEXT\">\n                      <shadow type=\"text\" id=\"iWeEld.6c2IEvp,6xm)B\">\n                        <field name=\"TEXT\">Your Maximum Loss Has reached</field>\n                      </shadow>\n                    </value>\n                  </block>\n                </statement>\n              </block>\n            </next>\n          </block>\n        </statement>\n      </block>\n    </statement>\n  </block>\n  <block type=\"before_purchase\" id=\"licmPn={lrajX{,il-1Y\" deletable=\"false\" x=\"0\" y=\"1232\">\n    <statement name=\"BEFOREPURCHASE_STACK\">\n      <block type=\"purchase\" id=\"g0$#P)s}l;60LDPCzx1`\">\n        <field name=\"PURCHASE_LIST\">DIGITOVER</field>\n      </block>\n    </statement>\n  </block>\n  <block type=\"procedures_defnoreturn\" id=\"+)Jp]R`$09C.V156kM~(\" collapsed=\"true\" x=\"0\" y=\"1408\">\n    <field name=\"NAME\">Start Info</field>\n    <comment pinned=\"false\" h=\"80\" w=\"160\">Describe this function...</comment>\n    <statement name=\"STACK\">\n      <block type=\"variables_set\" id=\"PU-?w;`R]HhLNcDWI68+\">\n        <field name=\"VAR\" id=\"is-FMy]az2Q0g8j+I|5%\">Initial Stake</field>\n        <value name=\"VALUE\">\n          <block type=\"variables_get\" id=\"IVw|IsFU~C[NNA=s%Oha\">\n            <field name=\"VAR\" id=\"L@/b)sz/N}%09a72BPX;\">Stake</field>\n          </block>\n        </value>\n        <next>\n          <block type=\"variables_set\" id=\"RSlx,kLC5]))K_}),bMX\">\n            <field name=\"VAR\" id=\"TpR#!@ZaN:g6gvsyAgHw\">Loop Stop</field>\n            <value name=\"VALUE\">\n              <block type=\"logic_boolean\" id=\"SFn9TQ,wOPQJRCdHpBh$\">\n                <field name=\"BOOL\">FALSE</field>\n              </block>\n            </value>\n            <next>\n              <block type=\"variables_set\" id=\":w3z]whhLf`+2tKu$5b2\">\n                <field name=\"VAR\" id=\"}*MNxllM3c9!0uB?hOIJ\">Loss Counter</field>\n                <value name=\"VALUE\">\n                  <block type=\"math_number\" id=\"Bsh5g+4T{7N]~S,47+-d\">\n                    <field name=\"NUM\">1</field>\n                  </block>\n                </value>\n              </block>\n            </next>\n          </block>\n        </next>\n      </block>\n    </statement>\n  </block>\n</xml>";
  const SYMBOLS = { '1HZ10V': 'Volatility 10 (1s)', R_10: 'Volatility 10', '1HZ25V': 'Volatility 25 (1s)', R_25: 'Volatility 25',
    '1HZ50V': 'Volatility 50 (1s)', R_50: 'Volatility 50', '1HZ75V': 'Volatility 75 (1s)', R_75: 'Volatility 75',
    '1HZ100V': 'Volatility 100 (1s)', R_100: 'Volatility 100' };
  const over = n => [`Over ${n}`, (9 - n) / 10, d => d > n];
  const under = n => [`Under ${n}`, n / 10, d => d < n];
  const MODES = {
    'O0 / U9': [over(0), under(9)], 'O1 / U8': [over(1), under(8)], 'O2 / U7': [over(2), under(7)], 'O3 / U6': [over(3), under(6)],
    'O4 / U5': [over(4), under(5)],
    'Even / Odd': [['Even', .5, d => d % 2 === 0], ['Odd', .5, d => d % 2 === 1]]
  };
  const RUN = 3;   // opposite digits in a row that give an Even/Odd entry

  const host = document.createElement('div');
  host.id = 'pt-copilot';
  host.style.cssText = 'position:fixed;z-index:2147483647;left:12px;top:90px';
  const root = host.attachShadow({ mode: 'open' });
  root.innerHTML = `<style>
  *{box-sizing:border-box;margin:0;font-family:system-ui,sans-serif}
  .box{width:min(94vw,430px);max-height:88vh;max-height:88dvh;display:flex;flex-direction:column;overflow:hidden;background:#eef4fc;color:#14284a;border:1px solid #fff;border-radius:26px;box-shadow:0 18px 50px #0007}
  header{display:flex;justify-content:space-between;align-items:center;padding:18px 24px;background:linear-gradient(110deg,#12213c,#2a5494);color:#fff;font-size:21px;font-weight:800;cursor:grab;touch-action:none;user-select:none}
  #close{background:none;border:0;color:#fff;font-size:28px}
  main{overflow:auto;padding:12px;display:grid;gap:11px}
  .hero{padding:22px 18px;border-radius:22px;color:#fff;background:linear-gradient(120deg,#0f2240,#1d4ed8)}
  .hero em{display:inline-block;font:700 11px system-ui;letter-spacing:2px;border:1px solid #ffffff55;border-radius:99px;padding:8px 12px}
  .hero h2{font-size:24px;margin:8px 0}
  .hero p{font-size:13px;color:#cfe0ff}
  .card{background:#fff;border:1px solid #d5e2f5;border-radius:20px;padding:12px}
  .row{display:grid;grid-template-columns:1fr 1fr;gap:10px}
  button{font:700 14px system-ui;cursor:pointer;border:1px solid #d5e2f5;border-radius:16px;background:#fff;color:#4a6185;padding:13px 8px}
  .tabs{display:grid;grid-template-columns:repeat(3,1fr);gap:3px;padding:8px}
  .tabs button{border:0;font-size:11px;padding:13px 2px}
  button.on,#scan{border:0;color:#fff;background:linear-gradient(110deg,#1d4ed8,#38bdf8)}
  button:disabled{opacity:.5}
  label{font:700 11px system-ui;letter-spacing:1px;color:#5b7094;text-transform:uppercase}
  input,output{display:block;width:100%;margin-top:6px;border:1px solid #d5e2f5;border-radius:14px;padding:12px;background:#fff;color:#14284a;font:700 15px system-ui;text-transform:none;letter-spacing:0}
  #status{font-weight:700;font-size:14px}
  #entry{text-align:center;font:800 20px system-ui;padding:16px}
  #entry.go{background:#16a34a;color:#fff}
  #entry small{display:block;font:600 12px system-ui;margin-top:4px}
  [hidden]{display:none!important}
  .min{width:46px;height:46px;border-radius:50%;border:2px solid #fff;background:linear-gradient(135deg,#1d4ed8,#38bdf8)}
  .min main,.min header span,.min #close{display:none}
  .min header{height:100%;padding:0;justify-content:center;background:none;font-size:12px}
  .box:not(.min) #orb{display:none}
  .min.live{animation:twinkle 1.4s ease-in-out infinite}
  @keyframes twinkle{50%{box-shadow:0 0 16px 6px #38bdf8cc}}
  @media (prefers-reduced-motion:reduce){.min.live{animation:none}}
  </style>
  <div class="box min">
    <header tabindex="0" aria-label="Entry Scanner"><b id="orb">AI</b><span>Entry Scanner</span><button id="close" aria-label="Minimise">✕</button></header>
    <main>
      <div class="hero"><em>✦ RECOVERY ENGINE</em><h2>Digits Scanner</h2><p id="about"></p></div>
      <div class="card tabs">${Object.keys(MODES).map(m => `<button data-m="${m}">${m}</button>`).join('')}</div>
      <div class="card row"><label>Ticks (scan depth)<input id="ticks" type="number" min="100" max="5000" value="1000"></label>
        <label>Stake<input id="stake" type="number" min="0.35" step="0.01" value="0.35"></label>
        <label>Take profit<input id="tp" type="number" min="0.01" step="0.01" value="2"></label>
        <label>Stop loss<input id="sl" type="number" min="0.35" step="0.01" value="5"></label>
        <label>Dominance % (Even/Odd, O4/U5)<input id="dom" type="number" min="50" max="70" step="0.1" value="52"></label>
        <label hidden>Min confidence %<input id="conf" type="number" min="0" max="99" value="55"></label></div>
      <div class="card row"><label>Selected market<output id="market"></output></label><label>Trade type<output id="type"></output></label></div>
      <div class="card" id="status">Not scanned yet</div>
      <div class="card" id="entry" hidden></div>
      <div class="row"><button id="scan">Scan &amp; Run</button><button id="load" disabled>Load Scanner Bot</button></div>
      <div class="row"><button data-bot="Alpha">Load Alpha bot</button><button data-bot="Bandwagon">Load Bandwagon bot</button></div>
    </main>
  </div>`;
  document.body.appendChild(host);
  const $ = s => root.querySelector(s);
  const box = $('.box'), head = $('header');

  // Drag the circle or the title bar; tap the circle to open
  const clamp = (x, y) => {
    host.style.left = Math.max(0, Math.min(x, document.documentElement.clientWidth - host.offsetWidth)) + 'px';
    host.style.top = Math.max(0, Math.min(y, innerHeight - host.offsetHeight)) + 'px';
  };
  const reclamp = () => clamp(host.offsetLeft, host.offsetTop);
  const setMin = v => { box.classList.toggle('min', v); reclamp(); };
  let grab = null;
  head.onpointerdown = e => {
    if (e.target.id === 'close') return;
    grab = { x: e.clientX - host.offsetLeft, y: e.clientY - host.offsetTop, sx: e.clientX, sy: e.clientY, moved: false };
    head.setPointerCapture(e.pointerId);
  };
  head.onpointermove = e => {
    if (!grab) return;
    if (Math.hypot(e.clientX - grab.sx, e.clientY - grab.sy) > 6) grab.moved = true;
    if (grab.moved) clamp(e.clientX - grab.x, e.clientY - grab.y);
  };
  head.onpointerup = () => { if (grab && !grab.moved && box.classList.contains('min')) setMin(false); grab = null; };
  head.onpointercancel = () => { grab = null; };
  head.onkeydown = e => { if (e.target === head && e.key === 'Enter') setMin(false); };
  $('#close').onclick = () => setMin(true);
  addEventListener('resize', reclamp);

  // One public Deriv connection for scanning and the live entry point
  let ws, id = 0, mode, best = null, digits = [], scanning = false;
  const waiting = new Map();
  let auto = false, timer;   // keeps scanning until confidence is high enough
  const cdf = z => {
    const t = 1 / (1 + .2316419 * Math.abs(z));
    const tail = .3989423 * Math.exp(-z * z / 2) * t * (.3193815 + t * (-.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
    return z > 0 ? 1 - tail : tail;
  };
  function cancel() {
    auto = armed = false;
    if (Object.keys(stream).length && ws?.readyState === 1) ws.send('{"forget_all":"ticks"}');
    stream = {};
    clearTimeout(timer);
    $('#scan').textContent = 'Scan & Run';
  }
  let armed = false;
  let stream = {};   // symbol -> { digits, pip } while waiting for a rule entry
  // Your market rules. low: digits that must each be at or under 10.5%. bars: they can't be green or red.
  const RULES = {
    'Over 4': { low: [0, 1, 2, 3, 4], dom: true, text: 'three digits 0–4, then one of 5–9',
      entry: d => d.slice(-4, -1).every(n => n <= 4) && d[d.length - 1] > 4 },
    'Under 5': { low: [5, 6, 7, 8, 9], dom: true, text: 'three digits 5–9, then one of 0–4',
      entry: d => d.slice(-4, -1).every(n => n >= 5) && d[d.length - 1] < 5 },
    'Even': { side: 0, text: '3 odd then 1 even, or yellow, then 1 odd, then 1 even' },
    'Odd': { side: 1, text: '3 even then 1 odd, or yellow, then 1 even, then 1 odd' },
    'Over 0': { low: [0], bars: true, text: '0, then any of 1–9',
      entry: d => { const lose = n => n === 0; return lose(d[d.length - 2]) && !lose(d[d.length - 1]); } },
    'Over 1': { low: [0, 1], bars: true, text: '0 or 1, then one of 2–9',
      entry: d => { const lose = n => n <= 1; return lose(d[d.length - 2]) && !lose(d[d.length - 1]); } },
    'Under 8': { low: [8, 9], bars: true, text: '8 or 9, then one of 0–7',
      entry: d => { const lose = n => n >= 8; return lose(d[d.length - 2]) && !lose(d[d.length - 1]); } },
    'Under 9': { low: [9], bars: true, text: '9, then any of 0–8',
      entry: d => { const lose = n => n === 9; return lose(d[d.length - 2]) && !lose(d[d.length - 1]); } },
    'Over 2': { low: [0, 1, 2], bars: true, text: 'digit 2, 5 or 6 (not green or red)',
      entry: (d, x) => [2, 5, 6].includes(x.now) && !x.bar(x.now) },
    'Under 7': { low: [7, 8, 9], bars: true, text: 'digit 4, 7 or 9 (not green or red)',
      entry: (d, x) => [4, 7, 9].includes(x.now) && !x.bar(x.now) },
    'Over 3': { low: [0, 1, 2, 3], text: 'three digits 0–3, then one of 4–9',
      entry: d => d.slice(-4, -1).every(n => n <= 3) && d[d.length - 1] > 3 },
    'Under 6': { low: [6, 7, 8, 9], text: 'three digits 6–9, then one of 0–5',
      entry: d => d.slice(-4, -1).every(n => n >= 6) && d[d.length - 1] < 6 }
  };
  const rulesFor = () => MODES[mode].map(m => m[0]).filter(m => RULES[m]);
  function check(digits, market) {
    const rule = RULES[market], count = Array(10).fill(0);
    digits.forEach(n => count[n]++);
    if (rule.side !== undefined) {
      // Digits from most to least frequent: green, blue ... yellow, red
      const rank = [...Array(10).keys()].sort((a, b) => count[b] - count[a]);
      const [green, blue, yellow, red] = [rank[0], rank[1], rank[8], rank[9]];
      const mine = n => n % 2 === rule.side;
      // Dominance: the whole side's share of all ticks
      const share = digits.filter(mine).length / digits.length * 100;
      const ok = share >= (Number($('#dom').value) || 52) && mine(green) && mine(blue) && !mine(yellow) && !mine(red);
      const last = digits[digits.length - 1];
      // Entry 1: three from the other side, then one from this side
      const three = digits.slice(-4, -1).every(n => !mine(n)) && mine(last);
      // Entry 2: yellow, then one more from yellow's side, then one from this side
      const afterYellow = digits[digits.length - 3] === yellow && !mine(digits[digits.length - 2]) && mine(last);
      return { ok, enter: ok && (three || afterYellow) };
    }
    const hi = Math.max(...count), lo = Math.min(...count);
    const x = { count, now: digits[digits.length - 1], bar: n => count[n] === hi || count[n] === lo };
    const lost = rule.low.reduce((sum, n) => sum + count[n], 0);
    const strong = !rule.dom || (1 - lost / digits.length) * 100 >= (Number($('#dom').value) || 52);
    const ok = strong && rule.low.every(n => count[n] / digits.length <= .105 && !(rule.bars && x.bar(n)));
    return { ok, enter: ok && rule.entry(digits, x) };
  }
  function onRuleTick(symbol) {
    const s = stream[symbol];
    for (const market of rulesFor()) {
      if (!check(s.digits, market).enter) continue;
      const pick = { symbol, name: SYMBOLS[symbol], market };
      cancel();
      $('#market').textContent = pick.name;
      $('#type').textContent = market;
      $('#status').textContent = `Entry point hit on ${pick.name}. Loading bot…`;
      load('Scanner bot', ALPHA, pick, true);
      return;
    }
  }
  function board() {
    if (!auto || !rulesFor().length) return;
    const ready = Object.entries(stream).flatMap(([sym, s]) =>
      rulesFor().filter(m => check(s.digits, m).ok).map(m => `${SYMBOLS[sym]}: ${m}`));
    $('#status').textContent = `Watching ${Object.keys(stream).length} markets. ${ready.length} meet your rules.`;
    $('#entry').hidden = false;
    $('#entry').innerHTML = `<small>${ready.join('<br>') || 'No market meets the rules yet'}</small>
      <small>${rulesFor().map(m => `${m}: enter on ${RULES[m].text}`).join('<br>')}</small>`;
  }
  async function watchRules() {
    scanning = true;
    stream = {};
    ws.send('{"forget_all":"ticks"}');
    const depth = Math.min(5000, Math.max(100, Math.round(Number($('#ticks').value) || 1000)));
    for (const symbol of Object.keys(SYMBOLS)) {
      const r = await ask({ ticks_history: symbol, end: 'latest', count: depth, style: 'ticks', subscribe: 1 });
      if (!auto) break;
      if (r?.history) stream[symbol] = { pip: r.pip_size, digits: r.history.prices.map(p => digit(p, r.pip_size)) };
    }
    scanning = false;
    if (!auto) { stream = {}; ws.send('{"forget_all":"ticks"}'); }
  }   // Even/Odd: run when the entry point appears
  const digit = (price, pip) => Number(Number(price).toFixed(pip).slice(-1));
  function connect() {
    ws = new WebSocket('wss://api.derivws.com/trading/v1/options/ws/public');
    ws.onopen = () => { box.classList.add('live'); if (best) watch(); if (auto && rulesFor().length) scan(); };
    ws.onclose = () => {
      box.classList.remove('live');
      stream = {};
      waiting.forEach(done => done(null));
      waiting.clear();
      setTimeout(connect, 3000);
    };
    ws.onmessage = e => {
      const r = JSON.parse(e.data);
      waiting.get(r.req_id)?.(r);
      waiting.delete(r.req_id);
      const s = r.msg_type === 'tick' && stream[r.tick.symbol];
      if (s && auto) {
        s.digits.push(digit(r.tick.quote, r.tick.pip_size ?? s.pip));
        s.digits.shift();
        onRuleTick(r.tick.symbol);
      }
      if (r.msg_type === 'tick' && r.tick.symbol === best?.symbol) {
        digits.push(digit(r.tick.quote, r.tick.pip_size ?? best.pip));
        digits.shift();
        entry();
      }
    };
  }
  const ask = msg => new Promise(done => {
    if (ws.readyState !== 1) return done(null);
    waiting.set(++id, done);
    ws.send(JSON.stringify({ ...msg, req_id: id }));
    setTimeout(() => done(null), 10000);
  });

  // Subscribe to the winner so the entry point stays live
  function watch() {
    ws.send('{"forget_all":"ticks"}');
    if (best && mode === 'Even / Odd') ws.send(JSON.stringify({ ticks: best.symbol, subscribe: 1 }));
  }
  function entry() {
    const el = $('#entry');
    el.hidden = !(best && mode === 'Even / Odd');
    if (el.hidden) return;
    const side = best.market === 'Odd' ? 1 : 0;
    let run = 0;
    while (run < digits.length && digits[digits.length - 1 - run] % 2 !== side) run++;
    el.classList.toggle('go', run >= RUN);
    el.innerHTML = `${run >= RUN ? `ENTER ${best.market.toUpperCase()} NOW` : `Entry point: wait ${run}/${RUN}`}
      <small>${armed ? 'Bot will start at the entry point. ' : ''}Enter ${best.market} after ${RUN} ${side ? 'even' : 'odd'} digits in a row. Last: ${digits.slice(-8).join(' ')}</small>`;
    if (armed && run >= RUN) { cancel(); load('Scanner bot', ALPHA, best, true); }
  }

  function reset() {
    armed = false;
    best = null;
    $('#market').textContent = 'Scan to find the best market';
    $('#type').textContent = 'Waiting for scan';
    $('#status').textContent = 'Not scanned yet';
    $('#load').disabled = true;
    entry();
  }
  function select(m) {
    if (scanning) return;
    cancel();
    mode = m;
    root.querySelectorAll('[data-m]').forEach(b => b.classList.toggle('on', b.dataset.m === m));
    $('#about').textContent = m === 'Even / Odd' ? 'Scans Even and Odd with a live entry point.'
      : RULES[MODES[m][0][0]] ? `Watches all markets for your ${MODES[m][0][0]} and ${MODES[m][1][0]} rules.`
      : `Scans ${MODES[m][0][0]} and ${MODES[m][1][0]} with recovery confirmation.`;
    reset();
    if (ws?.readyState === 1) watch();
  }
  root.querySelectorAll('[data-m]').forEach(b => b.onclick = () => select(b.dataset.m));

  // A market must beat its normal rate over the full depth AND the last 200 ticks
  $('#scan').onclick = () => {
    if (auto) { cancel(); if (!scanning) { reset(); $('#status').textContent = 'Cancelled'; } return; }
    if (scanning) return;
    auto = true;
    $('#scan').textContent = 'Cancel';
    scan();
  };
  async function scan() {
    clearTimeout(timer);
    const depth = Math.min(5000, Math.max(500, Math.round(Number($('#ticks').value) || 3000)));
    reset();
    if (rulesFor().length && ws.readyState === 1) return watchRules();
    if (ws.readyState !== 1) { $('#status').textContent = 'Connecting to Deriv…'; timer = setTimeout(scan, 3000); return; }
    ws.send('{"forget_all":"ticks"}');
    scanning = true;
    let top = null, done = 0;
    for (const [symbol, name] of Object.entries(SYMBOLS)) {
      $('#status').textContent = `Scanning ${name} (${++done} of 10)…`;
      const r = await ask({ ticks_history: symbol, end: 'latest', count: depth, style: 'ticks' });
      if (!r?.history) continue;
      const all = r.history.prices.map(p => digit(p, r.pip_size));
      for (const [market, base, win] of MODES[mode]) {
        const long = all.filter(win).length / all.length;
        const recent = all.slice(-200).filter(win).length / Math.min(200, all.length);
        const score = (long - base) / Math.sqrt(base * (1 - base) / all.length);
        if (long > base && recent > base && (!top || score > top.score))
          top = { symbol, name, market, long, recent, score, pip: r.pip_size, digits: all.slice(-200) };
      }
    }
    scanning = false;
    if (!auto) { $('#status').textContent = 'Cancelled'; return; }
    const need = Number($('#conf').value) || 0;
    // Discounted for the number of markets checked, since some look good by luck
    const conf = top ? Math.pow(cdf(top.score), 10 * MODES[mode].length) * 100 : 0;
    if (!top || conf < need) {
      $('#status').textContent = `${top ? `Best confidence ${conf.toFixed(1)}%, need ${need}%` : 'No confirmed market'}. Rescanning in 10 seconds…`;
      timer = setTimeout(scan, 10000);
      return;
    }
    best = top;
    digits = top.digits;
    $('#market').textContent = top.name;
    $('#type').textContent = top.market;
    $('#status').textContent = `${(top.long * 100).toFixed(1)}% over ${depth} ticks, ${(top.recent * 100).toFixed(1)}% over last 200. Confidence ${conf.toFixed(1)}%`;
    $('#load').disabled = false;
    if (mode === 'Even / Odd') {
      armed = true;
      timer = setTimeout(scan, 60000);   // stale after a minute: check confidence again
      entry();
      watch();
    } else { cancel(); load('Scanner bot', ALPHA, best, true); }
  }

  // Put a bot into Bot Builder; it never presses Run
  function build(xml, stake, pick, limits) {
    const dom = new DOMParser().parseFromString(xml, 'text/xml');
    const ns = dom.documentElement.namespaceURI, one = s => dom.querySelector(s);
    dom.querySelectorAll('statement[name="INITIALIZATION"] block[type="variables_set"]').forEach(b => {
      const name = b.querySelector(':scope > field[name="VAR"]').textContent;
      const field = b.querySelector(':scope > value > block > field[name="NUM"]');
      if (field && (name === 'Stake' || name === 'stake 2')) field.textContent = stake;
    });
    if (pick) {
      const [kind, barrier] = pick.market.split(' ');
      const contract = { Over: 'DIGITOVER', Under: 'DIGITUNDER', Even: 'DIGITEVEN', Odd: 'DIGITODD' }[kind];
      one('field[name="SYMBOL_LIST"]').textContent = pick.symbol;
      one('field[name="TRADETYPE_LIST"]').textContent = barrier ? 'overunder' : 'evenodd';
      one('field[name="TYPE_LIST"]').textContent = contract;
      one('field[name="PURCHASE_LIST"]').textContent = contract;
      if (barrier) {
        const options = one('block[type="trade_definition_tradeoptions"]');
        options.querySelector(':scope > mutation').setAttribute('has_prediction', 'true');
        const make = (tag, attr, val) => { const n = dom.createElementNS(ns, tag); n.setAttribute(attr, val); return n; };
        const value = make('value', 'name', 'PREDICTION'), block = make('block', 'type', 'math_number'), field = make('field', 'name', 'NUM');
        field.textContent = barrier;
        block.appendChild(field);
        value.appendChild(block);
        options.appendChild(value);
      }
    }
    if (limits) {
      // The file's end message says "strategy worked" even after a stop loss
      dom.querySelectorAll('block[type="text"] > field[name="TEXT"]').forEach(f => {
        if (f.textContent.includes('strategy worked'))
          f.textContent = 'Bot stopped: take profit or stop loss limit reached. Result: ';
      });
      let stakeVar;
      dom.querySelectorAll('statement[name="INITIALIZATION"] block[type="variables_set"]').forEach(b => {
        const v = b.querySelector(':scope > field[name="VAR"]');
        const field = b.querySelector(':scope > value > block > field[name="NUM"]');
        if (v.textContent === 'Stake') stakeVar = v;
        const set = { 'Target Profit': limits.tp, Martingale: 2, Loss: limits.sl }[v.textContent];
        if (field && set !== undefined) field.textContent = set;
      });
      // Trade again only if the next stake still fits inside the stop loss
      const holder = one('block[type="trade_again"]').closest('statement').parentNode;
      const cond = holder.querySelector(':scope > value[name="IF0"]');
      const frag = new DOMParser().parseFromString(`<block xmlns="${ns}" type="logic_operation"><field name="OP">AND</field><value name="A"></value>
        <value name="B"><block type="logic_compare"><field name="OP">GTE</field><value name="A"><block type="math_arithmetic"><field name="OP">MINUS</field>
        <value name="A"><block type="total_profit"></block></value><value name="B"><block type="variables_get"></block></value></block></value>
        <value name="B"><block type="math_number"><field name="NUM">${-limits.sl}</field></block></value></block></value></block>`, 'text/xml');
      const both = dom.importNode(frag.documentElement, true);
      both.querySelector('block[type="variables_get"]').appendChild(stakeVar.cloneNode(true));
      both.querySelector(':scope > value[name="A"]').appendChild(cond.firstElementChild);
      cond.appendChild(both);
    }
    return new XMLSerializer().serializeToString(dom);
  }
  async function load(title, source, pick, run) {
    try {
      let limits;
      if (run) {
        if (!localStorage.getItem('active_loginid')?.startsWith('DOT')) throw new Error('Switch to your demo account to auto-run');
        limits = { tp: Number($('#tp').value), sl: Number($('#sl').value) };
        if (!(limits.tp > 0) || !(limits.sl >= Math.max(.35, Number($('#stake').value)))) throw new Error('Set a take profit, and a stop loss no smaller than the stake');
      }
      location.hash = 'bot_builder';
      document.getElementById('id-bot-builder')?.click();
      let space;
      for (let i = 0; i < 60 && !(space = window.Blockly?.derivWorkspace); i++) await new Promise(r => setTimeout(r, 250));
      if (!space) throw new Error('Bot Builder did not open');
      if (/stop/i.test(document.getElementById('db-animation__run-button')?.textContent || '')) throw new Error('Stop the running bot first');
      const stake = Math.max(.35, Number($('#stake').value) || .35);
      const B = window.Blockly, xml = build(source, stake, pick, limits);
      space.clear();
      B.Xml.domToWorkspace((B.utils?.xml?.textToDom || B.Xml.textToDom)(xml), space);
      if (run) {
        await new Promise(r => setTimeout(r, 1500));
        const button = document.getElementById('db-animation__run-button');
        if (!button) throw new Error('Bot loaded. Tap Run yourself');
        button.click();
        $('#status').textContent = `${title} running: ${pick.market} on ${pick.name}. Stop it with the Stop button.`;
      } else $('#status').textContent = `${title} loaded with stake ${stake}. Tap Run when ready.`;
      setMin(true);
    } catch (e) { $('#status').textContent = `Could not load: ${e.message}`; }
  }
  $('#load').onclick = () => best && load('Scanner bot', ALPHA, best);
  root.querySelectorAll('[data-bot]').forEach(b => b.onclick = () =>
    load(`${b.dataset.bot} bot`, b.dataset.bot === 'Alpha' ? ALPHA : BANDWAGON));

  setInterval(() => ws?.readyState === 1 && ws.send('{"ping":1}'), 30000);
  setInterval(board, 500);
  select('O2 / U7');
  connect();
})();
