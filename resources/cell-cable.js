;
(()=>{
'use strict';
function cellMethods() {
'use strict';
/*! O'Hara T, Virág L, Varró A, Rudy Y (2011). O'Hara-Rudy 2011 (ORd), endocardial.
 * https://doi.org/10.1371/journal.pcbi.1002061
 * CellML SAN-ORd e65b98c, via https://computationalphysiology.github.io/odezoo/ohara-rudy-2011/
 * CC BY 3.0 https://creativecommons.org/licenses/by/3.0/
 * Adapted equations for JavaScript, stable GHK limit, controlled stimulus,
 * adjustable current scales and exponential midpoint integration.
 */
const stateNames=["v", "CaMKt", "nai", "nass", "ki", "kss", "cai", "cass", "cansr", "cajsr", "m", "hf", "hs", "j", "hsp", "jp", "mL", "hL", "hLp", "a", "iF", "iS", "ap", "iFp", "iSp", "d", "ff", "fs", "fcaf", "fcas", "jca", "ffp", "fcafp", "nca", "xrf", "xrs", "xs1", "xs2", "xk1", "Jrelnp", "Jrelp"];
const yInitial=[-87.0, 0.0, 7.0, 7.0, 145.0, 145.0, 0.0001, 0.0001, 1.2, 1.2, 0.0, 1.0, 1.0, 1.0, 1.0, 1.0, 0.0, 1.0, 1.0, 0.0, 1.0, 1.0, 0.0, 1.0, 1.0, 0.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0, 0.0, 0.0, 0.0, 0.0, 0.0, 1.0, 0.0, 0.0];
const {exp,log,sqrt,pow}=Math;
function ghk(x){return x===0?1:x/Math.expm1(x);}
function ordStep(s0,s,out,dt,celltype,stim,kr,cal,ks,ions){
  const v=s[0];
  const CaMKt=s[1];
  const nai=s[2];
  const nass=s[3];
  const ki=s[4];
  const kss=s[5];
  const cai=s[6];
  const cass=s[7];
  const cansr=s[8];
  const cajsr=s[9];
  const m=s[10];
  const hf=s[11];
  const hs=s[12];
  const j=s[13];
  const hsp=s[14];
  const jp=s[15];
  const mL=s[16];
  const hL=s[17];
  const hLp=s[18];
  const a=s[19];
  const iF=s[20];
  const iS=s[21];
  const ap=s[22];
  const iFp=s[23];
  const iSp=s[24];
  const d=s[25];
  const ff=s[26];
  const fs=s[27];
  const fcaf=s[28];
  const fcas=s[29];
  const jca=s[30];
  const ffp=s[31];
  const fcafp=s[32];
  const nca=s[33];
  const xrf=s[34];
  const xrs=s[35];
  const xs1=s[36];
  const xs2=s[37];
  const xk1=s[38];
  const Jrelnp=s[39];
  const Jrelp=s[40];
  const nao=140.0;
  const cao=1.8;
  const ko=5.4;
  const R=8314.0;
  const T=310.0;
  const F=96485.0;
  const zna=1.0;
  const zca=2.0;
  const zk=1.0;
  const L=0.01;
  const rad=0.0011;
  const amp=-80.0;
  const duration=0.5;
  const stimStart=50.0;
  const KmCaMK=0.15;
  const aCaMK=0.05;
  const bCaMK=0.00068;
  const CaMKo=0.05;
  const KmCaM=0.0015;
  const cmdnmax_b=0.05;
  const kmcmdn=0.00238;
  const trpnmax=0.07;
  const kmtrpn=0.0005;
  const BSRmax=0.047;
  const KmBSR=0.00087;
  const BSLmax=1.124;
  const KmBSL=0.0087;
  const csqnmax=10.0;
  const kmcsqn=0.8;
  const cm=1.0;
  const PKNa=0.01833;
  const mssV1=39.57;
  const mssV2=9.871;
  const mtV1=11.64;
  const mtV2=34.77;
  const mtD1=6.765;
  const mtD2=8.552;
  const mtV3=77.42;
  const mtV4=5.955;
  const hssV1=82.9;
  const hssV2=6.086;
  const Ahf=0.99;
  const GNa=75.0;
  const thL=200.0;
  const GNaL_b=0.0075;
  const Gto_b=0.02;
  const Kmn=0.002;
  const k2n=1000.0;
  const PCa_b=0.0001*cal;
  const GKr_b=0.046*kr;
  const GKs_b=0.0034*ks;
  const GK1_b=0.1908;
  const kna1=15.0;
  const kna2=5.0;
  const kna3=88.12;
  const kasymm=12.5;
  const wna=60000.0;
  const wca=60000.0;
  const wnaca=5000.0;
  const kcaon=1500000.0;
  const kcaoff=5000.0;
  const qna=0.5224;
  const qca=0.167;
  const KmCaAct=0.00015;
  const Gncx_b=0.0008;
  const k1p=949.5;
  const k1m=182.4;
  const k2p=687.2;
  const k2m=39.4;
  const k3p=1899.0;
  const k3m=79300.0;
  const k4p=639.0;
  const k4m=40.0;
  const Knai0=9.073;
  const Knao0=27.78;
  const delta=-0.155;
  const Kki=0.5;
  const Kko=0.3582;
  const MgADP=0.05;
  const MgATP=9.8;
  const Kmgatp=1.698e-07;
  const H=1e-07;
  const eP=4.2;
  const Khp=1.698e-07;
  const Knap=224.0;
  const Kxkur=292.0;
  const Pnak_b=30.0;
  const GKb_b=0.003;
  const PNab=3.75e-10;
  const PCab=2.5e-08;
  const GpCa=0.0005;
  const KmCap=0.0005;
  const bt=4.75;
  const Aff=0.6;
  const tjca=75.0;
  const vcell=(1000.0*3.14*rad*rad*L);
  const Ageo=((2.0*3.14*rad*rad)+(2.0*3.14*rad*L));
  const Istim=stim;
  const vffrt=((v*F*F)/(R*T));
  const vfrt=((v*F)/(R*T));
  const thf=(1.0/((1.432e-05*exp(((-(v+1.196))/6.285)))+(6.149*exp(((v+0.5096)/20.27)))));
  const ths=(1.0/((0.009794*exp(((-(v+17.95))/28.05)))+(0.3343*exp(((v+5.73)/56.66)))));
  const tj=(2.038+(1.0/((0.02136*exp(((-(v+100.6))/8.281)))+(0.3052*exp(((v+0.9941)/38.45))))));
  const hssp=(1.0/(1.0+exp(((v+89.1)/6.086))));
  const mLss=(1.0/(1.0+exp(((-(v+42.85))/5.264))));
  const hLss=(1.0/(1.0+exp(((v+87.61)/7.488))));
  const hLssp=(1.0/(1.0+exp(((v+93.81)/7.488))));
  const ass=(1.0/(1.0+exp(((-(v-14.34))/14.82))));
  const ta=(1.0515/((1.0/(1.2089*(1.0+exp(((-(v-18.4099))/29.3814)))))+(3.5/(1.0+exp(((v+100.0)/29.3814))))));
  const iss=(1.0/(1.0+exp(((v+43.94)/5.711))));
  const tiF_b=(4.562+(1.0/((0.3933*exp(((-(v+100.0))/100.0)))+(0.08004*exp(((v+50.0)/16.59))))));
  const tiS_b=(23.62+(1.0/((0.001416*exp(((-(v+96.52))/59.05)))+(1.78e-08*exp(((v+114.1)/8.079))))));
  const AiF=(1.0/(1.0+exp(((v-213.6)/151.2))));
  const assp=(1.0/(1.0+exp(((-(v-24.34))/14.82))));
  const dti_develop=(1.354+(0.0001/(exp(((v-167.4)/15.89))+exp(((-(v-12.23))/0.2154)))));
  const dti_recover=(1.0-(0.5/(1.0+exp(((v+70.0)/20.0)))));
  const dss=(1.0/(1.0+exp(((-(v+3.94))/4.23))));
  const td=(0.6+(1.0/(exp(((-0.05)*(v+6.0)))+exp((0.09*(v+14.0))))));
  const fss=(1.0/(1.0+exp(((v+19.58)/3.696))));
  const tff=(7.0+(1.0/((0.0045*exp(((-(v+20.0))/10.0)))+(0.0045*exp(((v+20.0)/10.0))))));
  const tfs=(1000.0+(1.0/((3.5e-05*exp(((-(v+5.0))/4.0)))+(3.5e-05*exp(((v+5.0)/6.0))))));
  const tfcaf=(7.0+(1.0/((0.04*exp(((-(v-4.0))/7.0)))+(0.04*exp(((v-4.0)/7.0))))));
  const tfcas=(100.0+(1.0/((0.00012*exp(((-v)/3.0)))+(0.00012*exp((v/7.0))))));
  const Afcaf=(0.3+(0.6/(1.0+exp(((v-10.0)/10.0)))));
  const xrss=(1.0/(1.0+exp(((-(v+8.337))/6.789))));
  const txrf=(12.98+(1.0/((0.3652*exp(((v-31.66)/3.869)))+(4.123e-05*exp(((-(v-47.78))/20.38))))));
  const txrs=(1.865+(1.0/((0.06629*exp(((v-34.7)/7.355)))+(1.128e-05*exp(((-(v-29.74))/25.94))))));
  const Axrf=(1.0/(1.0+exp(((v+54.81)/38.21))));
  const rkr=(((1.0/(1.0+exp(((v+55.0)/75.0))))*1.0)/(1.0+exp(((v-10.0)/30.0))));
  const xs1ss=(1.0/(1.0+exp(((-(v+11.6))/8.932))));
  const txs1=(817.3+(1.0/((0.0002326*exp(((v+48.28)/17.8)))+(0.001292*exp(((-(v+210.0))/230.0))))));
  const txs2=(1.0/((0.01*exp(((v-50.0)/20.0)))+(0.0193*exp(((-(v+66.54))/31.0)))));
  const txk1=(122.2/(exp(((-(v+127.2))/20.36))+exp(((v+236.8)/69.33))));
  const xkb=(1.0/(1.0+exp(((-(v-14.48))/18.34))));
  const CaMKb=((CaMKo*(1.0-CaMKt))/(1.0+(KmCaM/cass)));
  const delta_epi=((celltype===1.0)?(1.0-(0.95/(1.0+exp(((v+70.0)/5.0))))):1.0);
  const upScale=((celltype===1.0)?1.3:1.0);
  const cmdnmax=((celltype===1.0)?(cmdnmax_b*1.3):cmdnmax_b);
  const KsCa=(1.0+(0.6/(1.0+pow((3.8e-05/cai),1.4))));
  const Jdiff=((cass-cai)/0.2);
  const Bcass=(1.0/(1.0+((BSRmax*KmBSR)/pow((KmBSR+cass),2.0))+((BSLmax*KmBSL)/pow((KmBSL+cass),2.0))));
  const Bcajsr=(1.0/(1.0+((csqnmax*kmcsqn)/pow((kmcsqn+cajsr),2.0))));
  const ENa=(((R*T)/F)*log((nao/nai)));
  const EK=(((R*T)/F)*log((ko/ki)));
  const xk1ss=(1.0/(1.0+exp(((-(v+(2.5538*ko)+144.59))/((1.5692*ko)+3.8115)))));
  const rk1=(1.0/(1.0+exp((((v+105.8)-(2.6*ko))/9.493))));
  const EKs=(((R*T)/F)*log(((ko+(PKNa*nao))/(ki+(PKNa*nai)))));
  const mss=(1.0/(1.0+exp(((-(v+mssV1))/mssV2))));
  const tm=(1.0/((mtD1*exp(((v+mtV1)/mtV2)))+(mtD2*exp(((-(v+mtV3))/mtV4)))));
  const hss=(1.0/(1.0+exp(((v+hssV1)/hssV2))));
  const Ahs=(1.0-Ahf);
  const thLp=(3.0*thL);
  const GNaL=((celltype===1.0)?(GNaL_b*0.6):GNaL_b);
  const Gto=((celltype===1.0)?(Gto_b*4.0):(celltype===2.0)?(Gto_b*4.0):Gto_b);
  const Afs=(1.0-Aff);
  const km2n=(jca*1.0);
  const JdiffNa=((nass-nai)/2.0);
  const JdiffK=((kss-ki)/2.0);
  const PCa=((celltype===1.0)?(PCa_b*1.2):(celltype===2.0)?(PCa_b*2.5):PCa_b);
  const GKr=((celltype===1.0)?(GKr_b*1.3):(celltype===2.0)?(GKr_b*0.8):GKr_b);
  const GKs=((celltype===1.0)?(GKs_b*1.4):GKs_b);
  const GK1=((celltype===1.0)?(GK1_b*1.2):(celltype===2.0)?(GK1_b*1.3):GK1_b);
  const hca=exp(((qca*v*F)/(R*T)));
  const hna=exp(((qna*v*F)/(R*T)));
  const h4_i=(1.0+((nai/kna1)*(1.0+(nai/kna2))));
  const h4_ss=(1.0+((nass/kna1)*(1.0+(nass/kna2))));
  const h10_i=(kasymm+1.0+((nao/kna1)*(1.0+(nao/kna2))));
  const h10_ss=(kasymm+1.0+((nao/kna1)*(1.0+(nao/kna2))));
  const k2_i=kcaoff;
  const k5_i=kcaoff;
  const k2_ss=kcaoff;
  const k5_ss=kcaoff;
  const allo_i=(1.0/(1.0+pow((KmCaAct/cai),2.0)));
  const allo_ss=(1.0/(1.0+pow((KmCaAct/cass),2.0)));
  const Gncx=((celltype===1.0)?(Gncx_b*1.1):(celltype===2.0)?(Gncx_b*1.4):Gncx_b);
  const Knai=(Knai0*exp(((delta*v*F)/(3.0*R*T))));
  const Knao=(Knao0*exp((((1.0-delta)*v*F)/(3.0*R*T))));
  const P=(eP/(1.0+(H/Khp)+(nai/Knap)+(ki/Kxkur)));
  const b1=(k1m*MgADP);
  const a2=k2p;
  const a4=(((k4p*MgATP)/Kmgatp)/(1.0+(MgATP/Kmgatp)));
  const Pnak=((celltype===1.0)?(Pnak_b*0.9):(celltype===2.0)?(Pnak_b*0.7):Pnak_b);
  const GKb=((celltype===1.0)?(GKb_b*0.6):GKb_b);
  const IpCa=((GpCa*cai)/(KmCap+cai));
  const a_rel=(0.5*bt);
  const tau_rel_temp=(bt/(1.0+(0.0123/cajsr)));
  const btp=(1.25*bt);
  const Jleak=((0.0039375*cansr)/15.0);
  const Jtr=((cansr-cajsr)/100.0);
  const vmyo=(0.68*vcell);
  const vnsr=(0.0552*vcell);
  const vjsr=(0.0048*vcell);
  const vss=(0.02*vcell);
  const Acap=(2.0*Ageo);
  const PhiCaL=(4.0*((F/2)*ghk((2.0*vfrt)))*((cass*exp((2.0*vfrt)))-(0.341*cao)));
  const PhiCaNa=(1.0*((F/1)*ghk((1.0*vfrt)))*((0.75*nass*exp((1.0*vfrt)))-(0.75*nao)));
  const PhiCaK=(1.0*((F/1)*ghk((1.0*vfrt)))*((0.75*kss*exp((1.0*vfrt)))-(0.75*ko)));
  const INab=(PNab*((F/1)*ghk(vfrt))*((nai*exp(vfrt))-nao));
  const ICab=(PCab*4.0*((F/2)*ghk((2.0*vfrt)))*((cai*exp((2.0*vfrt)))-(0.341*cao)));
  const thsp=(3.0*ths);
  const tjp=(1.46*tj);
  const AiS=(1.0-AiF);
  const fcass=fss;
  const tffp=(2.5*tff);
  const tfcafp=(2.5*tfcaf);
  const Afcas=(1.0-Afcaf);
  const Axrs=(1.0-Axrf);
  const xs2ss=xs1ss;
  const CaMKa=(CaMKb+CaMKt);
  const tiF=(tiF_b*delta_epi);
  const tiS=(tiS_b*delta_epi);
  const Jupnp=((upScale*0.004375*cai)/(cai+0.00092));
  const Jupp=((upScale*2.75*0.004375*cai)/((cai+0.00092)-0.00017));
  const Bcai=(1.0/(1.0+((cmdnmax*kmcmdn)/pow((kmcmdn+cai),2.0))+((trpnmax*kmtrpn)/pow((kmtrpn+cai),2.0))));
  const tmL=tm;
  const jss=hss;
  const h=((Ahf*hf)+(Ahs*hs));
  const hp=((Ahf*hf)+(Ahs*hsp));
  const f=((Aff*ff)+(Afs*fs));
  const fp=((Aff*ffp)+(Afs*fs));
  const anca=(1.0/((k2n/km2n)+pow((1.0+(Kmn/cass)),4.0)));
  const PCap=(1.1*PCa);
  const PCaNa=(0.00125*PCa);
  const PCaK=(0.0003574*PCa);
  const IKs=(GKs*KsCa*xs1*xs2*(v-EKs));
  const IK1=(GK1*sqrt(ko)*rk1*xk1*(v-EK));
  const h1_i=(1.0+((nai/kna3)*(1.0+hna)));
  const h7_i=(1.0+((nao/kna3)*(1.0+(1.0/hna))));
  const h1_ss=(1.0+((nass/kna3)*(1.0+hna)));
  const h7_ss=(1.0+((nao/kna3)*(1.0+(1.0/hna))));
  const h5_i=((nai*nai)/(h4_i*kna1*kna2));
  const h6_i=(1.0/h4_i);
  const h5_ss=((nass*nass)/(h4_ss*kna1*kna2));
  const h6_ss=(1.0/h4_ss);
  const h11_i=((nao*nao)/(h10_i*kna1*kna2));
  const h12_i=(1.0/h10_i);
  const h11_ss=((nao*nao)/(h10_ss*kna1*kna2));
  const h12_ss=(1.0/h10_ss);
  const a1=((k1p*pow((nai/Knai),3.0))/((pow((1.0+(nai/Knai)),3.0)+pow((1.0+(ki/Kki)),2.0))-1.0));
  const b4=((k4m*pow((ki/Kki),2.0))/((pow((1.0+(nai/Knai)),3.0)+pow((1.0+(ki/Kki)),2.0))-1.0));
  const b2=((k2m*pow((nao/Knao),3.0))/((pow((1.0+(nao/Knao)),3.0)+pow((1.0+(ko/Kko)),2.0))-1.0));
  const a3=((k3p*pow((ko/Kko),2.0))/((pow((1.0+(nao/Knao)),3.0)+pow((1.0+(ko/Kko)),2.0))-1.0));
  const b3=((k3m*P*H)/(1.0+(MgATP/Kmgatp)));
  const IKb=(GKb*xkb*(v-EK));
  const tau_rel=((tau_rel_temp<0.001)?0.001:tau_rel_temp);
  const a_relp=(0.5*btp);
  const tau_relp_temp=(btp/(1.0+(0.0123/cajsr)));
  const i=((AiF*iF)+(AiS*iS));
  const ip=((AiF*iFp)+(AiS*iSp));
  const fca=((Afcaf*fcaf)+(Afcas*fcas));
  const fcap=((Afcaf*fcafp)+(Afcas*fcas));
  const xr=((Axrf*xrf)+(Axrs*xrs));
  const fINap=(1.0/(1.0+(KmCaMK/CaMKa)));
  const fINaLp=(1.0/(1.0+(KmCaMK/CaMKa)));
  const fItop=(1.0/(1.0+(KmCaMK/CaMKa)));
  const fICaLp=(1.0/(1.0+(KmCaMK/CaMKa)));
  const fJrelp=(1.0/(1.0+(KmCaMK/CaMKa)));
  const fJupp=(1.0/(1.0+(KmCaMK/CaMKa)));
  const tiFp=(dti_develop*dti_recover*tiF);
  const tiSp=(dti_develop*dti_recover*tiS);
  const PCaNap=(0.00125*PCap);
  const PCaKp=(0.0003574*PCap);
  const h2_i=((nai*hna)/(kna3*h1_i));
  const h3_i=(1.0/h1_i);
  const h8_i=(nao/(kna3*hna*h7_i));
  const h9_i=(1.0/h7_i);
  const h2_ss=((nass*hna)/(kna3*h1_ss));
  const h3_ss=(1.0/h1_ss);
  const h8_ss=(nao/(kna3*hna*h7_ss));
  const h9_ss=(1.0/h7_ss);
  const k6_i=(h6_i*cai*kcaon);
  const k6_ss=(h6_ss*cass*kcaon);
  const k1_i=(h12_i*cao*kcaon);
  const k1_ss=(h12_ss*cao*kcaon);
  const x2=((b2*b1*b4)+(a1*a2*a3)+(a3*b1*b4)+(a2*a3*b4));
  const x1=((a4*a1*a2)+(b2*b4*b3)+(a2*b4*b3)+(b3*a1*a2));
  const x3=((a2*a3*a4)+(b3*b2*b1)+(b2*b1*a4)+(a3*a4*b1));
  const x4=((b4*b3*b2)+(a3*a4*a1)+(b2*a4*a1)+(b3*b2*a1));
  const tau_relp=((tau_relp_temp<0.001)?0.001:tau_relp_temp);
  const IKr=(GKr*sqrt((ko/5.4))*xr*rkr*(v-EK));
  const INa=(GNa*(v-ENa)*pow(m,3.0)*(((1.0-fINap)*h*j)+(fINap*hp*jp)));
  const INaL=(GNaL*(v-ENa)*mL*(((1.0-fINaLp)*hL)+(fINaLp*hLp)));
  const Ito=(Gto*(v-EK)*(((1.0-fItop)*a*i)+(fItop*ap*ip)));
  const ICaL=(((1.0-fICaLp)*PCa*PhiCaL*d*((f*(1.0-nca))+(jca*fca*nca)))+(fICaLp*PCap*PhiCaL*d*((fp*(1.0-nca))+(jca*fcap*nca))));
  const Jrel=(((1.0-fJrelp)*Jrelnp)+(fJrelp*Jrelp));
  const Jup=((((1.0-fJupp)*Jupnp)+(fJupp*Jupp))-Jleak);
  const ICaNa=(((1.0-fICaLp)*PCaNa*PhiCaNa*d*((f*(1.0-nca))+(jca*fca*nca)))+(fICaLp*PCaNap*PhiCaNa*d*((fp*(1.0-nca))+(jca*fcap*nca))));
  const ICaK=(((1.0-fICaLp)*PCaK*PhiCaK*d*((f*(1.0-nca))+(jca*fca*nca)))+(fICaLp*PCaKp*PhiCaK*d*((fp*(1.0-nca))+(jca*fcap*nca))));
  const k4pp_i=(h2_i*wnaca);
  const k7_i=(h5_i*h2_i*wna);
  const k4p_i=((h3_i*wca)/hca);
  const k3pp_i=(h8_i*wnaca);
  const k8_i=(h8_i*h11_i*wna);
  const k3p_i=(h9_i*wca);
  const k4pp_ss=(h2_ss*wnaca);
  const k7_ss=(h5_ss*h2_ss*wna);
  const k4p_ss=((h3_ss*wca)/hca);
  const k3pp_ss=(h8_ss*wnaca);
  const k8_ss=(h8_ss*h11_ss*wna);
  const k3p_ss=(h9_ss*wca);
  const E1=(x1/(x1+x2+x3+x4));
  const E2=(x2/(x1+x2+x3+x4));
  const E3=(x3/(x1+x2+x3+x4));
  const E4=(x4/(x1+x2+x3+x4));
  const Jrel_inf_temp=((a_rel*(-ICaL))/(1.0+(1.0*pow((1.5/cajsr),8.0))));
  const Jrel_temp=((a_relp*(-ICaL))/(1.0+pow((1.5/cajsr),8.0)));
  const k4_i=(k4p_i+k4pp_i);
  const k3_i=(k3p_i+k3pp_i);
  const k4_ss=(k4p_ss+k4pp_ss);
  const k3_ss=(k3p_ss+k3pp_ss);
  const JnakNa=(3.0*((E1*a3)-(E2*b3)));
  const JnakK=(2.0*((E4*b1)-(E3*a1)));
  const Jrel_inf=((celltype===2.0)?(Jrel_inf_temp*1.7):Jrel_inf_temp);
  const Jrel_infp=((celltype===2.0)?(Jrel_temp*1.7):Jrel_temp);
  const x2_i=((k1_i*k7_i*(k4_i+k5_i))+(k4_i*k6_i*(k1_i+k8_i)));
  const x1_i=((k2_i*k4_i*(k7_i+k6_i))+(k5_i*k7_i*(k2_i+k3_i)));
  const x3_i=((k1_i*k3_i*(k7_i+k6_i))+(k8_i*k6_i*(k2_i+k3_i)));
  const x4_i=((k2_i*k8_i*(k4_i+k5_i))+(k3_i*k5_i*(k1_i+k8_i)));
  const x2_ss=((k1_ss*k7_ss*(k4_ss+k5_ss))+(k4_ss*k6_ss*(k1_ss+k8_ss)));
  const x1_ss=((k2_ss*k4_ss*(k7_ss+k6_ss))+(k5_ss*k7_ss*(k2_ss+k3_ss)));
  const x3_ss=((k1_ss*k3_ss*(k7_ss+k6_ss))+(k8_ss*k6_ss*(k2_ss+k3_ss)));
  const x4_ss=((k2_ss*k8_ss*(k4_ss+k5_ss))+(k3_ss*k5_ss*(k1_ss+k8_ss)));
  const INaK=(Pnak*((zna*JnakNa)+(zk*JnakK)));
  const E1_i=(x1_i/(x1_i+x2_i+x3_i+x4_i));
  const E2_i=(x2_i/(x1_i+x2_i+x3_i+x4_i));
  const E3_i=(x3_i/(x1_i+x2_i+x3_i+x4_i));
  const E4_i=(x4_i/(x1_i+x2_i+x3_i+x4_i));
  const E1_ss=(x1_ss/(x1_ss+x2_ss+x3_ss+x4_ss));
  const E2_ss=(x2_ss/(x1_ss+x2_ss+x3_ss+x4_ss));
  const E3_ss=(x3_ss/(x1_ss+x2_ss+x3_ss+x4_ss));
  const E4_ss=(x4_ss/(x1_ss+x2_ss+x3_ss+x4_ss));
  const JncxCa_i=((E2_i*k2_i)-(E1_i*k1_i));
  const JncxNa_i=(((3.0*((E4_i*k7_i)-(E1_i*k8_i)))+(E3_i*k4pp_i))-(E2_i*k3pp_i));
  const JncxCa_ss=((E2_ss*k2_ss)-(E1_ss*k1_ss));
  const JncxNa_ss=(((3.0*((E4_ss*k7_ss)-(E1_ss*k8_ss)))+(E3_ss*k4pp_ss))-(E2_ss*k3pp_ss));
  const INaCa_i=(0.8*Gncx*allo_i*((zna*JncxNa_i)+(zca*JncxCa_i)));
  const INaCa_ss=(0.2*Gncx*allo_ss*((zna*JncxNa_ss)+(zca*JncxCa_ss)));
  out[0]=s0[0]+dt*(-(INa+INaL+Ito+ICaL+ICaNa+ICaK+IKr+IKs+IK1+INaCa_i+INaCa_ss+INaK+INab+IKb+IpCa+ICab+Istim));
  out[1]=s0[1]+dt*((aCaMK*CaMKb*(CaMKb+CaMKt))-(bCaMK*CaMKt));
  out[2]=s0[2]+dt*((((-(INa+INaL+(3.0*INaCa_i)+(3.0*INaK)+INab))*Acap*cm)/(F*vmyo))+((JdiffNa*vss)/vmyo));
  out[3]=s0[3]+dt*((((-(ICaNa+(3.0*INaCa_ss)))*cm*Acap)/(F*vss))-JdiffNa);
  out[4]=s0[4]+dt*((((-((Ito+IKr+IKs+IK1+IKb+Istim)-(2.0*INaK)))*cm*Acap)/(F*vmyo))+((JdiffK*vss)/vmyo));
  out[5]=s0[5]+dt*((((-ICaK)*cm*Acap)/(F*vss))-JdiffK);
  out[6]=s0[6]+dt*(Bcai*(((((-((IpCa+ICab)-(2.0*INaCa_i)))*cm*Acap)/(2.0*F*vmyo))-((Jup*vnsr)/vmyo))+((Jdiff*vss)/vmyo)));
  out[7]=s0[7]+dt*(Bcass*(((((-(ICaL-(2.0*INaCa_ss)))*cm*Acap)/(2.0*F*vss))+((Jrel*vjsr)/vss))-Jdiff));
  out[8]=s0[8]+dt*(Jup-((Jtr*vjsr)/vnsr));
  out[9]=s0[9]+dt*(Bcajsr*(Jtr-Jrel));
  out[10]=s0[10]+(mss-s0[10])*(-Math.expm1(-dt/tm));
  out[11]=s0[11]+(hss-s0[11])*(-Math.expm1(-dt/thf));
  out[12]=s0[12]+(hss-s0[12])*(-Math.expm1(-dt/ths));
  out[13]=s0[13]+(jss-s0[13])*(-Math.expm1(-dt/tj));
  out[14]=s0[14]+(hssp-s0[14])*(-Math.expm1(-dt/thsp));
  out[15]=s0[15]+(jss-s0[15])*(-Math.expm1(-dt/tjp));
  out[16]=s0[16]+(mLss-s0[16])*(-Math.expm1(-dt/tmL));
  out[17]=s0[17]+(hLss-s0[17])*(-Math.expm1(-dt/thL));
  out[18]=s0[18]+(hLssp-s0[18])*(-Math.expm1(-dt/thLp));
  out[19]=s0[19]+(ass-s0[19])*(-Math.expm1(-dt/ta));
  out[20]=s0[20]+(iss-s0[20])*(-Math.expm1(-dt/tiF));
  out[21]=s0[21]+(iss-s0[21])*(-Math.expm1(-dt/tiS));
  out[22]=s0[22]+(assp-s0[22])*(-Math.expm1(-dt/ta));
  out[23]=s0[23]+(iss-s0[23])*(-Math.expm1(-dt/tiFp));
  out[24]=s0[24]+(iss-s0[24])*(-Math.expm1(-dt/tiSp));
  out[25]=s0[25]+(dss-s0[25])*(-Math.expm1(-dt/td));
  out[26]=s0[26]+(fss-s0[26])*(-Math.expm1(-dt/tff));
  out[27]=s0[27]+(fss-s0[27])*(-Math.expm1(-dt/tfs));
  out[28]=s0[28]+(fcass-s0[28])*(-Math.expm1(-dt/tfcaf));
  out[29]=s0[29]+(fcass-s0[29])*(-Math.expm1(-dt/tfcas));
  out[30]=s0[30]+(fcass-s0[30])*(-Math.expm1(-dt/tjca));
  out[31]=s0[31]+(fss-s0[31])*(-Math.expm1(-dt/tffp));
  out[32]=s0[32]+(fcass-s0[32])*(-Math.expm1(-dt/tfcafp));
  out[33]=s0[33]+dt*((anca*k2n)-(nca*km2n));
  out[34]=s0[34]+(xrss-s0[34])*(-Math.expm1(-dt/txrf));
  out[35]=s0[35]+(xrss-s0[35])*(-Math.expm1(-dt/txrs));
  out[36]=s0[36]+(xs1ss-s0[36])*(-Math.expm1(-dt/txs1));
  out[37]=s0[37]+(xs2ss-s0[37])*(-Math.expm1(-dt/txs2));
  out[38]=s0[38]+(xk1ss-s0[38])*(-Math.expm1(-dt/txk1));
  out[39]=s0[39]+(Jrel_inf-s0[39])*(-Math.expm1(-dt/tau_rel));
  out[40]=s0[40]+(Jrel_infp-s0[40])*(-Math.expm1(-dt/tau_relp));
  if(ions){ions[0]=INa;ions[1]=INaL;ions[2]=ICaL;ions[3]=Ito;ions[4]=IKr;ions[5]=IKs;ions[6]=IK1;}
}

const linear=(a,b,h)=> (h-a)/(b-a);
function measures(v,dt,start=0,limit='record_end') {
  const b=Math.round(start/dt),rest=v[b];
  let peak=rest,index=b,maxSlope=-Infinity,up=0,act=null;
  for(let i=b+1;i<v.length;i++){
    maxSlope=Math.max(maxSlope,(v[i]-v[i-1])/dt);
    if(v[i]>peak){peak=v[i];index=i;}
    if(v[i-1]<-30&&v[i]>=-30){
      up++;
      if(act===null) act=dt*(i-1+linear(v[i-1],v[i],-30));
    }
  }
  const activationStatus=rest>=-30?'rest_at_or_above_threshold':up===0?'no_upward_crossing':
      up>1?'multiple_upward_crossings':peak<0?'peak_below_zero':'valid';
  const ok=activationStatus==='valid';
  let multiple=false;
  function apd(f){
    if(!ok)return null;
    const h=rest+(1-f)*(peak-rest);
    let point=null,n=0;
    for(let i=index+1;i<v.length;i++) if(v[i-1]>h&&v[i]<=h){
      n++;point=dt*(i-1+linear(v[i-1],v[i],h));
    }
    if(n>1 || (n && v.at(-1)>h))multiple=true;
    return point===null||v.at(-1)>h ? null:point-act;
  }
  const APD30=apd(.3),APD50=apd(.5),APD90=apd(.9);
  const status=x=>!ok?'invalid_activation':x===null?'censored_at_'+limit:'measured';
  return {rest,amplitude:peak-rest,maxSlope,APD30,APD50,APD90,
      measurement:{start_ms:start,end_ms:dt*(v.length-1),limit,activation:activationStatus,
        APD30:status(APD30),APD50:status(APD50),APD90:status(APD90)},
      plateau100:ok?v[Math.round((act+100)/dt)]??null:null,up,activation:ok?act:null,
      recovery:APD90===null?null:act+APD90,multiple};
}
function cell(p,profile,alt,dt=.02,windowMs=600){
  const human=p.kind==='ord', nBeat=p.beats, cycle=p.cycle;
  const scale=alt?[p.kr,p.cal,p.ks]:[1,1,1];
  const tau=150+(alt?p.gradient*(p.xi-.5):0);
  const vals=human?new Float64Array(yInitial):new Float64Array([0,1]);
  const mid=new Float64Array(vals.length),ions=new Float64Array(7);
  const names=human?['INa','INaL','ICaL','Ito','IKr','IKs','IK1']:['in','out'];
  const stride=Math.round(.1/dt), step=dt*stride;
  let last,metrics=[];
  for(let beat=0;beat<nBeat;beat++){
    const length=beat===nBeat-1?windowMs:cycle;
    const n=Math.round(length/dt), v=[], ca=[],current=names.map(()=>[]);
    for(let i=0;i<=n;i++){
      const save=i%stride===0;
      const active=i>=Math.round(50/dt)&&i<Math.round((human?50.5:51)/dt);
      if(save){
        v.push(human?vals[0]:100*vals[0]-80);
        if(human)ca.push(1000*vals[6]);
        if(!Number.isFinite(vals[0]) || human&&!(vals[6]>0&&vals[7]>0&&vals[8]>0&&vals[9]>0))throw Error('state');
      }
      if(i===n&&beat<nBeat-1)break;
      if(human) {
        const stim=active?-80:0;
        ordStep(vals,vals,mid,dt*.5,profile,stim,scale[0],scale[1],scale[2],save?ions:null);
        if(i!==n)ordStep(vals,mid,vals,dt,profile,stim,scale[0],scale[1],scale[2],null);
      }else{
        const u=vals[0],h=vals[1],target=u<.13?1:0;
        const stim=active?.2:0;
        ions[0]=h*u*u*(1-u)/.3;ions[1]=-u/6;
        const m=u+dt*.5*(ions[0]+ions[1]+stim);
        const g=target+(h-target)*exp(-dt*.5/(target?120:tau));
        const mt=m<.13?1:0;
        if(i!==n){
          vals[0]=u+dt*(g*m*m*(1-m)/.3-m/6+stim);
          vals[1]=mt+(h-mt)*exp(-dt/(mt?120:tau));
        }
      }
      if(save)current.forEach((column,k)=>column.push(ions[k]));
    }
    // Complete the previous beat using the pre-stimulus state at the next onset.
    // The shared cycle boundary is already the last sample of the previous trace.
    if(last){
      const pre=v.slice(1,1+Math.round(50/step));
      metrics.push(measures(last.v.concat(pre),step,50,'next_stimulus'));
    }
    if(beat===nBeat-1)metrics.push(measures(v,step,50));
    last={v,ca,current};
  }
  return {...last,profile:human?profile:null,scale:human?scale:null,tau:human?null:tau,metrics,names,dt,step};
}
function cable(p,gradient,dx=.25,dt=.02,duration=550){
  const N=Math.round(p.mm/dx)+1, end=N-1, x=Array.from({length:N},(_,i)=>dx*i);
  const a=Math.cos(p.angle*Math.PI/180)**2;
  const si=p.si*(.174*a+.019*(1-a)), se=p.se*(.625*a+.236*(1-a));
  const D=1000*si*se/(si+se)/120;
  const r=D*dt/(dx*dx);
  const inv=new Float64Array(N),upper=new Float64Array(N);
  const v=new Float64Array(N),h=new Float64Array(N).fill(1),tmp=new Float64Array(N);
  const tau=x.map(mm=>150+gradient*(mm/p.mm-.5));
  const pulse=x.map(mm=>(p.direction==='all'||(p.direction==='in'?mm:p.mm-mm)<=2)?.32:0);
  const w=x.map((_,j)=>j===0||j===end?.5:1);
  const frames=[],phi=[],record=x.map(()=>[]);
  const m=Math.round(duration/dt),interval=Math.round(1/dt);
  const relax=tau.map(t=>exp(-dt/t)),half=tau.map(t=>exp(-dt/(2*t))),rr=exp(-dt/120),rh=exp(-dt/240);
  for(let i=0;i<N;i++){
    inv[i]=1/(1+2*r-(i?r*(i===end?2:1)*upper[i-1]:0));
    upper[i]=(i?1:2)*r*inv[i];
  }
  let balance=0;
  for(let t=0;t<=m;t++){
    if(t%interval===0){
      const vm=Array.from(v,u=>100*u-80),mean=vm.reduce((s,z,i)=>s+w[i]*z,0)/end;
      frames.push(vm);
      phi.push(vm.map(z=>-si/(si+se)*(z-mean)));
    }
    if(t%Math.round(.1/dt)===0)for(let i=0;i<N;i++)record[i].push(v[i]*100-80);
    if(t===m)break;
    const stimulated=t>=Math.round(10/dt)&&t<Math.round(11/dt);
    let before=0,after=0;
    for(let i=0;i<N;i++){
      const u=v[i],g=h[i],stim=stimulated?pulse[i]:0;
      const z=u+dt*.5*(g*u*u*(1-u)/.3-u/6+stim);
      const gg=u<.13?1+(g-1)*rh:g*half[i];
      h[i]=z<.13?1+(g-1)*rr:g*relax[i];
      const b=u+dt*(gg*z*z*(1-z)/.3-z/6+stim);
      before+=w[i]*b;
      tmp[i]=(b+(i?r*(i===end?2:1)*tmp[i-1]:0))*inv[i];
    }
    for(let i=end;i>=0;i--){
      v[i]=tmp[i]+(i<end?upper[i]*v[i+1]:0);after+=w[i]*v[i];
    }
    balance=Math.max(balance,Math.abs(after-before)/end);
  }
  const table=record.map(trace=>measures(trace,.1));
  const act=table.map(t=>t.activation),rec=table.map(t=>t.recovery);
  const left=Math.round(end*.2),right=end-left;
  const delay=act[left]===null||act[right]===null?null:Math.abs(act[left]-act[right]);
  const speed=p.direction==='all'||!delay?null:(x[right]-x[left])/delay;
  return {x,si,se,D,dx,dt,tau,vm:frames,phi,act,rec,speed,balance,gradient};
}
function run(p){
  const tic=performance.now();
  const c=[cell(p,p.a,false),cell(p,p.b,true)];
  const fibers=[cable(p,0),cable(p,p.gradient)];
  return {version:'MULE-M 1.21.6 • cell-cable/1',p,cell:c,cable:fibers,compute_ms:performance.now()-tic,
    cellProtocol:{model:p.kind==='ord'?'O’Hara–Rudy 2011 • PMR e65b98c':'Mitchell–Schaeffer 2003',
      doi:p.kind==='ord'?'10.1371/journal.pcbi.1002061':'10.1016/S0092-8240(03)00041-7',
      initial:p.kind==='ord'?Object.fromEntries(stateNames.map((k,i)=>[k,yInitial[i]])):{u:0,h:1},
      stimulus:p.kind==='ord'?{on_ms:50,width_ms:.5,uA_per_uF:-80}:{on_ms:50,width_ms:1,per_ms:.2},
      measurement:{time_origin:'Start of each cycle',nonfinal_end:'Pre-stimulus state at the next onset',
        final_end_ms:600,sample_ms:c[0].step,crossing:'Linear interpolation, last downward crossing after the peak'},
      units:{v:'mV',ca:'µmol/L',current:p.kind==='ord'?'µA/µF':'1/ms',time:'ms',scale:['GKr','PCa','GKs']}},
    cableProtocol:{model:'Mitchell–Schaeffer 1D',chi_per_m:12000,C_F_per_m2:.01,initial:{u:0,h:1},
      stimulus:{on_ms:10,width_ms:1,per_ms:.32,width_mm:p.direction==='all'?p.mm:2,
        effective_width_mm:p.direction==='all'?p.mm:2+fibers[0].dx/2,
        spatial_rule:'Full pulse at every selected node including both endpoints. Effective width uses trapezoidal weights.'},
      frame_ms:1,measurement_ms:.1,units:{x:'mm',vm:'mV',phi:'mV',speed:'m/s',time:'ms',D:'mm²/ms',si:'S/m',se:'S/m'}},
    limitations:['Transient pacing','Isolated cell and cable are separate experiments','Ideal cable without torso or clinical interpretation']};
}
return {cell,cable,measures,run};
}

function initCells(){
 const root=document.getElementById('cellPanel'),detail=document.getElementById('tejido');
 if(!root||!detail||root.hasAttribute('data-loaded'))return;
 const en=true;
 const L=(es,eng)=>(eng);
 const fmt=(v,n=1)=>Number.isFinite(v)?v.toFixed(n).replace('.',('.')):'—';
 const node=key=>root.querySelector('[data-cell="'+key+'"]');
 const profile=[('Subendocardial'),('Subepicardial'),('Midmyocardial (M)')], types=[0,2,1], options=types.map(i=>profile[i]);
 const field=(key,title,values,selected,labels=[])=>'<label>'+title+'<select data-cell="'+key+'">'+values.map((v,i)=>'<option value="'+v+'"'+(v===selected?' selected':'')+'>'+(labels[i]??String(v).replace('.',('.')))+'</option>').join('')+'</select></label>';
 const scales=[.8,.9,1,1.1,1.2],freq=[500,600,750,1000,1200];
 const warn=[('Transient pacing.'),('The isolated cell and cable are separate experiments.'),('Ideal cable without torso or clinical interpretation.')];
 let ready=false,busy=false,worker=null,workerURL='',watchdog=0,last=null,previousWidth=0;
 function build(){
   ready=true;root.setAttribute('data-loaded','true');
   root.innerHTML='<style>'+
   '#cellPanel{display:block;color:#142639;background:#fff;line-height:1.45;font-size:14px;max-width:100%;min-width:0;padding:12px 0;overflow-wrap:anywhere;box-sizing:border-box}'+
   '#cellPanel *{box-sizing:border-box}#cellPanel [hidden]{display:none!important}'+
   '#cellPanel p{color:#41576b;font:inherit;max-width:96ch;margin:6px 0 12px}#cellPanel h3{margin:18px 0 7px;font-weight:600;font-size:1.15em;line-height:1.35;color:#142639}'+
   '#cellPanel .ccf{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(150px,100%),1fr));align-items:end;gap:8px 12px;margin:10px 0 14px}'+
   '#cellPanel label{display:flex;flex-direction:column;justify-content:end;align-items:stretch;color:#142639;font:500 13px/1.25 var(--ui-type,system-ui),sans-serif;gap:5px;min-width:0;margin:0}'+
   '#cellPanel :is(button,select){background:#064f9d;color:#fff;display:block;padding:7px 10px;cursor:pointer;font:500 13px/1.35 var(--ui-type,system-ui),sans-serif;border:1px solid #064f9d;border-radius:4px;box-shadow:none;max-width:100%;min-height:34px;white-space:normal}'+
   '#cellPanel button:enabled:hover{background:#003e81}#cellPanel select{width:100%;appearance:auto;background:white;color:#142639;border-color:#aebdcb}#cellPanel option{color:#142639;background:white}#cellPanel button:disabled{opacity:.55;cursor:default}#cellPanel :is(button,select,input):focus-visible{outline:2px solid #d46219;outline-offset:2px}'+
   '#cellPanel .ccops{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:10px 0 14px}#cellPanel .ccops label{flex:1;min-width:160px}'+
   '#cellPanel .ccplots{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(298px,100%),1fr));gap:14px;margin:12px 0}#cellPanel figure{margin:0;min-width:0;padding:4px 0}'+
   '#cellPanel figcaption{font:600 13px/1.25 var(--ui-type,system-ui),sans-serif;color:#142639;margin:0 0 4px}#cellPanel svg{display:block;width:100%;height:auto;max-height:none;overflow:visible}'+
   '#cellPanel svg text{font:11px var(--ui-type,system-ui),sans-serif;fill:#314961;stroke:none}#cellPanel .ccscroll{overflow-x:auto;margin:8px 0 12px}'+
   '#cellPanel table{width:100%;font:13px/1.4 var(--ui-type,system-ui),sans-serif;border-collapse:collapse;font-variant-numeric:tabular-nums;white-space:nowrap}'+
   '#cellPanel td,#cellPanel th{text-align:right;padding:5px 9px;border-bottom:1px solid #d7e2ed;color:#142639;background:white}#cellPanel th:first-child{text-align:left;padding-left:1px}'+
   '#cellPanel .cclegend{font:600 13px/1.55 var(--ui-type,system-ui),sans-serif;display:flex;gap:8px 16px;flex-wrap:wrap}#cellPanel .cclegend span::before{display:inline-block;width:25px;border-top:3px solid #0040bd;content:"";vertical-align:middle;margin-right:6px}'+
   '#cellPanel .cclegend span+span::before{border-top:3px dashed #b43900}#cellPanel input[type=range]{accent-color:#064f9d;width:100%;margin:5px 0;cursor:pointer}'+
   '#cellPanel .ccnote{font-size:13px;color:#41576b}#cellPanel [data-cell="status"]{font-size:13px}#cellPanel details{margin:12px 0 0;padding:8px 0;border:0;border-top:1px solid #b0c1d3}#cellPanel details summary{cursor:pointer}'+
   '</style>'+
   '<p>'+('Compare two isolated cell profiles under identical pacing. The cable model shows how coupling affects recovery in an idealized wall. Both calculations run locally, independently of the ECG comparison.')+'</p>'+
   '<h3>'+('01  Isolated cell')+'</h3>'+
   '<div class="ccf">'+
   field('kind',('Model'),['ord','ms'],'ord',['O’Hara–Rudy 2011','Mitchell–Schaeffer 2003'])+
   field('cycle',('Cycle and rate'),freq,1000,freq.map(v=>v+' ms\u2003'+60000/v+' '+('bpm')))+
   field('beats',('Stimuli'),[1,2,3],1)+'</div>'+
   '<div data-cell="human"><p class="ccnote">'+('Human ventricular myocyte at 310 K. The M profile is a model hypothesis. The cable probe position does not assign a phenotype. Each multiplier for B scales the corresponding baseline parameter of the selected profile. Select two or three stimuli to change cycle length.')+'</p><div class="ccf">'+
   field('a',('Profile A'),types,0,options)+field('b',('Profile B'),types,1,options)+
   field('kr','B\u2003GKr ×',scales,1)+field('ks','B\u2003GKs ×',scales,1)+field('cal','B\u2003PCa ×',scales,1)+'</div></div>'+
   '<p data-cell="generic" class="ccnote" hidden>'+('Generic model without intrinsic transmural differentiation. A uses τclose of 150 ms. B uses the closing time constant at the selected cable probe. The inward and outward terms are phenomenological.')+'</p>'+
   '<h3>'+('02–03  Transmural cable and extracellular potential')+'</h3>'+
   '<p class="ccnote">'+('One-dimensional Mitchell–Schaeffer cable. Coordinate ξ runs from the endocardium (0) to the epicardium (1). The gradient changes closing kinetics. Recovery is measured after propagation.')+'</p>'+
   '<div class="ccf">'+
   field('mm',('Thickness (mm)'),[8,10,12,16,20],12)+
   field('xi',('Probe ξ (region)'),[0,.25,.5,.75,1],.5,['0\u2003Endo',fmt(.25,2),fmt(.5)+'\u2003'+('Midwall'),fmt(.75,2),'1\u2003Epi'])+
   field('gradient',('Δτclose Epi − Endo (ms)'),[-100,-60,-30,0,30,60,100],60)+
   field('angle',('Angle between fiber and cable axis (°)'),[0,30,45,60,80,90],80)+
   field('si',('Coupling σi ×'),[.5,.75,1,1.25,1.5],1)+
   field('se',('Extracellular σe ×'),[.5,.75,1,1.25,1.5],1)+
   field('direction',('Cable stimulus'),['in','out','all'],'in',['Endo → Epi','Epi → Endo',('Simultaneous')])+'</div>'+
   '<div class="ccops"><button type="button" data-cell="run">'+('Calculate')+'</button><button type="button" data-cell="stop" hidden>'+('Cancel')+'</button><button type="button" data-cell="save" disabled>'+('Export JSON')+'</button><button type="button" data-cell="load">'+('Import JSON')+'</button><input data-cell="import" type="file" accept=".json,application/json" hidden><span data-cell="status" role="status"></span></div>'+
   '<div data-cell="result" hidden><h3>'+('Last cell response')+'</h3>'+
   '<div class="cclegend" data-cell="key"></div><div class="ccplots" data-cell="aps"></div><div class="ccops"><label>'+('Current')+'<select data-cell="current"></select></label><span data-cell="cycleInfo"></span></div>'+
   '<div data-cell="measure"></div><h3>'+('Cable response')+'</h3>'+
   '<div class="cclegend"><span>'+('Homogeneous')+'</span><span>'+('Selected gradient')+'</span></div>'+
   '<p data-cell="properties"></p><label><span data-cell="instant"></span><input type="range" min="0" max="550" step="1" value="25" data-cell="time"></label>'+
   '<div class="ccplots" data-cell="fast"></div><div class="ccplots" data-cell="slow"></div><div data-cell="probe"></div></div>'+
   '<details><summary>'+('Method, measurements and initial conditions')+'</summary>'+
   '<p>'+('ORd integrates the 41 states of CellML e65b98c with an exponential midpoint scheme and a 0.02 ms step. Each train starts from the CellML initial state, V = −87 mV and [Ca²⁺]i = 0.1 µM. The original supplement also describes a different endocardial state at 1 Hz. A −80 µA/µF stimulus starts at 50 ms for 0.5 ms each cycle. GKr, GKs and PCa multipliers are sensitivity perturbations. PCa also affects the Na and K branches of the calcium channel.')+'</p>'+
   '<p>'+('For Mitchell–Schaeffer, V = 100u − 80 mV and du/dt = hu²(1−u)/0.3 − u/6 + S. At u ≥ 0.13, the gate h closes with time constant τclose. Below this threshold it opens with τopen = 120 ms. Initial state (u,h) = (0,1). In the isolated cell S = 0.2 ms⁻¹ for 1 ms starting at 50 ms.')+'</p>'+
   '<p>'+('The cell plots show 600 ms from the start of the final cycle. No steady state is assumed. Measurement times are relative to the start of each cycle. Each window begins at stimulus onset (50 ms). For earlier beats, the window includes the voltage immediately before the next stimulus. For the last beat, it ends at 600 ms. Activation requires a resting voltage below −30 mV, exactly one upward crossing of −30 mV, and a peak ≥ 0 mV. Rest is the voltage at stimulus onset.')+'</p>'+
   '<p>'+('APD runs from activation to the last downward crossing after the peak at 30%, 50%, or 90% repolarization. A dash indicates invalid activation or a censored measurement. With valid activation, APD is censored if there is no downward crossing or if voltage ends above the threshold. Crossings use linear interpolation. The model measures plateau voltage 100 ms after activation and calculates the maximum slope over 0.1 ms intervals.')+'</p>'+
   '<p>'+('Isolated sealed-end cable. Conductivity along the axis is σ = σ∥ cos² α + σ⊥ sin² α. Intracellular and extracellular pairs are (0.174, 0.019) and (0.625, 0.236) S/m before scaling. D = 1000 σi σe / [(σi+σe) χ Cm] with χ = 12,000 m⁻¹ and Cm = 0.01 F/m². The D ∂²u/∂x² term uses implicit diffusion with Δx = 0.25 mm and Δt = 0.02 ms. Extracellular potential φe = −σi (V − spatial mean of V)/(σi+σe) is in mV and has zero mean.')+'</p>'+
   '<p>'+('A single S = 0.32 ms⁻¹ pulse lasts 1 ms starting at 10 ms. Edge stimulation applies the full pulse at every node within 2 mm of the selected edge, including the node at 2 mm. At Δx = 0.25 mm, trapezoidal weights give an effective width of 2.125 mm (8.5 grid intervals), 6.25% greater than 2 mm. Simultaneous stimulation covers the full cable. Apparent speed uses the nodes nearest 20% and 80% of the thickness. Recovery is measured at 90%. The cable has no electrodes or torso. Its results are separate from the leads in the comparator.')+'</p>'+
   '<p class="ccnote">O’Hara, Virág, Varró &amp; Rudy (2011), <a href="https://doi.org/10.1371/journal.pcbi.1002061">PLoS Computational Biology</a> &emsp; <a href="https://computationalphysiology.github.io/odezoo/ohara-rudy-2011/">CellML pmr-e65b98c</a> &emsp; <a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a>. '+('Adapted to JavaScript with changes to integration, a zero-voltage limit and controls for pacing and channel parameters.')+' <a href="https://pubmed.ncbi.nlm.nih.gov/12909250/" title="DOI 10.1016/S0092-8240(03)00041-7">Mitchell &amp; Schaeffer (2003)</a>.</p></details>';
   root.querySelectorAll('select').forEach(el=>{if(el!==node('current'))el.addEventListener('change',dirty)});
   node('run').onclick=()=>run();
   node('load').onclick=()=>node('import').click();node('import').onchange=restore;node('stop').onclick=cancel;node('save').onclick=save;
   node('time').oninput=instant;node('current').onchange=aps;
   if('ResizeObserver' in window)new ResizeObserver(()=>{
     if(last&&root.clientWidth>0&&Math.abs(root.clientWidth-previousWidth)>1){previousWidth=root.clientWidth;plots();}
   }).observe(root);
   run();
 }
 function get(){
   const p={};for(const k of ['kind','cycle','beats','a','b','kr','cal','ks','xi','gradient','mm','angle','si','se','direction']){
     const v=node(k).value;p[k]=k==='kind'||k==='direction'?v:Number(v);
   }
   if(p.kind==='ms'){p.a=null;p.b=null;p.kr=p.ks=p.cal=null;}
   return p;
 }
 function stop(){
   clearTimeout(watchdog);if(worker)worker.terminate();worker=null;
   if(workerURL)URL.revokeObjectURL(workerURL);workerURL='';
   busy=false;node('run').disabled=false;node('stop').hidden=true;
 }
 function cancel(){stop();node('status').textContent=('Calculation canceled.');}
 function dirty(){
   if(busy)stop();
   last=null;node('result').hidden=true;node('save').disabled=true;
   const ms=node('kind').value==='ms';
   node('human').hidden=ms;node('generic').hidden=!ms;node('cycle').disabled=+node('beats').value===1;
   node('status').textContent=('Select “Calculate” to apply the changes.');
 }
 function failed(){
   stop();node('status').textContent=('Local calculation interrupted. Try the initial settings in a browser with Web Workers.');
 }
 function run(previous){
   const p=get();dirty();busy=true;
   node('run').disabled=true;node('stop').hidden=false;
   node('status').textContent=('Calculating cell and cable responses…');
   try{
     const code=cellMethods.toString()+'\nself.onmessage=e=>self.postMessage(cellMethods().run(e.data));';
     workerURL=URL.createObjectURL(new Blob([code],{type:'text/javascript'}));
     const w=worker=new Worker(workerURL);
     w.onmessage=e=>{
       if(w!==worker)return;stop();last=e.data;last.limitations=warn;
       node('status').textContent=('Local compute time ')+fmt(last.compute_ms,0)+' ms';
       node('result').hidden=false;node('save').disabled=false;show();
       if(previous){
         const earlier=previous.version!==last.version&&!previous.cellProtocol?.measurement;
         const added=new Set(['measurement','effective_width_mm','spatial_rule']);
         const match=(a,b)=>{
           if(typeof a==='number')return Number.isFinite(b)&&Math.abs(a-b)<=1e-7*(1+Math.abs(a));
           if(!a||typeof a!=='object')return a===b;
           if(!b||typeof b!=='object'||Array.isArray(a)!==Array.isArray(b))return false;
           if(Array.isArray(a)&&a.length!==b.length)return false;
           return Object.keys(a).every(k=>earlier&&added.has(k)||Object.hasOwn(b,k)&&match(a[k],b[k]));
         };
         const same=['cell','cable','cellProtocol','cableProtocol'].every(k=>match(last[k],previous[k]));
         node('status').textContent=(same?'Reproduction verified.':'File mismatch. Recalculated values are shown.')+
           (earlier?' Earlier files used shorter measurement windows for nonfinal beats.':'');
         const frame=previous.view?.frame_ms,ion=previous.view?.current;
         if(Number.isInteger(frame)&&frame>=0&&frame<=550)node('time').value=frame;
         if(last.cell[0].names.includes(ion))node('current').selectedIndex=last.cell[0].names.indexOf(ion);
         plots();
       }
     };
     w.onerror=()=>{if(w===worker)failed()};
     watchdog=setTimeout(failed,15000);w.postMessage(p);
   }catch{failed();}
 }
 function plot(title,sets,step,xlabel,xmark=null){
   const num=step===.1&&last?.p.kind==='ord'?3:2;
   const cols=Math.min(num,Math.max(1,Math.floor((root.clientWidth+14)/312)));
   const W=Math.max(242,Math.min(840,(root.clientWidth-14*(cols-1))/cols));
   const H=173,X=48,Y=12,A=W-X-17,B=H-Y-32;
   const span=(sets[0].length-1)*step;
   const x=t=>X+A*t/span;
   let lo=Infinity,hi=-Infinity;
   for(const s of sets)for(const z of s)if(Number.isFinite(z)){lo=Math.min(lo,z);hi=Math.max(hi,z);}
   if(!Number.isFinite(lo))return '<figure><figcaption>'+title+'</figcaption><p>'+('No valid measurement')+'</p></figure>';
   const pad=Math.max(hi-lo,1)*.07;lo-=pad;hi+=pad;
   const y=z=>Y+B*(hi-z)/(hi-lo);
   let g='<figure><figcaption>'+title+'</figcaption><svg role="img" aria-label="'+title+'" viewBox="0 0 '+W+' '+H+'">';
   const tick=(x,y,t,align='middle')=>'<text x="'+x+'" y="'+y+'" text-anchor="'+align+'">'+t+'</text>';
   const line=(x1,y1,x2,y2,c='#dbe3eb')=>'<path stroke="'+c+'" stroke-width="1" d="M'+x1+' '+y1+'L'+x2+' '+y2+'"/>';
   for(let i=0;i<5;i++){
     const v=lo+i*(hi-lo)/4,tx=x(i*span/4),z=y(v);
     g+=line(X,z,X+A,z)+line(tx,Y,tx,Y+B)+tick(X-5,z+4,fmt(v,hi-lo>28?0:hi-lo>2?1:2),'end')+tick(tx,Y+B+15,fmt(i*span/4,Number.isInteger(span/4)?0:1));
   }
   g+=tick(X+A/2,H-2,xlabel);
   if(xmark!==null)g+=line(x(xmark),Y,x(xmark),Y+B,'#41576b');
   sets.forEach((s,j)=>{
     let path='',move=true;const record=(i)=>{if(!Number.isFinite(s[i])){move=true;return;}path+=(move?'M':'L')+x(i*step).toFixed(2)+' '+y(s[i]).toFixed(2);move=false;};
     const n=Math.max(1,Math.floor(s.length/A));
     for(let i=0;i<s.length;i+=n){
       let a=i,b=i;for(let k=i+1;k<Math.min(s.length,i+n);k++){if(s[k]<s[a])a=k;if(s[k]>s[b])b=k;}
       record(Math.min(a,b));if(a!==b)record(Math.max(a,b));
     }
     if(n>1)record(s.length-1);
     if(path)g+='<path d="'+path+'" stroke="'+(j?'#b43900':'#0040bd')+'" fill="none" stroke-linejoin="round" stroke-width="2.12"'+(j?' stroke-dasharray="6 3"':'')+'/>';
   });
   return g+'</svg></figure>';
 }
 function table(head,rows){
   return '<div class="ccscroll" tabindex="0"><table><thead><tr>'+head.map(t=>'<th scope="col">'+t+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr><th scope="row">'+r[0]+'</th>'+r.slice(1).map(z=>'<td>'+z+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
 }
 function aps(){
   if(!last)return;
   const c=last.cell,t=('Time (ms)'), k=node('current').selectedIndex;
   const human=last.p.kind==='ord',step=c[0].step;
   node('aps').innerHTML=plot('Vm (mV)',c.map(d=>d.v),step,t,50)+
     (human?plot('[Ca²⁺]i (µM)',c.map(d=>d.ca),step,t,50):'')+
     plot(node('current').options[k].textContent+(human?' (µA/µF)':' (ms⁻¹)'),c.map(d=>d.current[k]),step,t,50);
 }
 function instant(){
   if(!last)return;
   const c=last.cable,t=+node('time').value,x=last.p.mm*last.p.xi;
   node('instant').textContent=('Cable time')+'\u2003'+t+' ms';
   node('fast').innerHTML=plot('Vm (mV)',c.map(d=>d.vm[t]),c[0].dx,'x (mm)',x)+plot('φe (mV)',c.map(d=>d.phi[t]),c[0].dx,'x (mm)',x);
 }
 function plots(){
   aps();instant();
   const c=last.cable,x=last.p.mm*last.p.xi;
   node('slow').innerHTML=plot(('Activation (ms)'),c.map(d=>d.act),c[0].dx,'x (mm)',x)+plot(('90% recovery (ms)'),c.map(d=>d.rec),c[0].dx,'x (mm)',x);
 }
 function show(){
   const {cell:c,cable:r,p}=last,h=p.kind==='ord';
   const labels=c.map((d,i)=>(i?'B\u2003':'A\u2003')+(h?profile[d.profile]:'τclose '+fmt(d.tau,1)+' ms'));
   node('key').innerHTML=labels.map(q=>'<span>'+q+'</span>').join('');
   node('current').innerHTML=(h?c[0].names:[('Inward'),('Outward')]).map((v,i)=>'<option value="'+i+'">'+v+'</option>').join('');
   node('current').selectedIndex=h?4:0;
   node('cycleInfo').textContent='Each stimulus starts 50 ms into its cycle. The train starts from the model’s initial state. Both traces in each panel share an automatic scale.'+
     (p.beats>1?' Earlier beats are measured through the pre-stimulus voltage at '+(p.cycle+50)+' ms relative to each cycle start.':'');
   const rows=[['rest',('Rest')+' (mV)'],['amplitude',('Amplitude')+' (mV)'],['maxSlope','max dV/dt (mV/ms)'],['plateau100','V(tact + 100 ms) (mV)'],['APD30','APD30 (ms)'],['APD50','APD50 (ms)'],['APD90','APD90 (ms)'],['activation',('Activation')+' (ms)'],['recovery',('Recovery')+' (ms)']];
   const values=rows.map(([k,t])=>[t,...c.map(d=>fmt(d.metrics.at(-1)[k]))]);
   if(h)values.push(['max [Ca²⁺]i (µM)',...c.map(d=>fmt(Math.max(...d.ca),3))]);
   for(let i=0;i<p.beats-1;i++)values.push(['APD90\u2003S'+(i+1)+' (ms)',...c.map(d=>fmt(d.metrics[i].APD90))]);
   const reasons={rest_at_or_above_threshold:'resting voltage ≥ −30 mV',no_upward_crossing:'no upward crossing of −30 mV',
     multiple_upward_crossings:'multiple upward crossings of −30 mV',peak_below_zero:'peak below 0 mV'};
   const notes=[];
   c.forEach((d,j)=>d.metrics.forEach((m,k)=>{
     const tag='Profile '+(j?'B':'A')+', S'+(k+1)+' ';
     const q=m.measurement;
     if(q.activation!=='valid')notes.push(tag+'did not meet the activation criteria ('+reasons[q.activation]+').');
     else{
       const missing=['APD30','APD50','APD90'].filter(key=>m[key]===null);
       if(missing.length)notes.push(tag+'has censored measurements ('+missing.join(', ')+'). Recovery was incomplete at '+
         (q.limit==='next_stimulus'?'the next stimulus':'the end of the record')+' ('+fmt(q.end_ms,0)+' ms from cycle start).');
       if(m.multiple)notes.push(tag+'crossed a repolarization threshold more than once. Reported APDs use the last downward crossing.');
     }
   }));
   node('measure').innerHTML=table([('Measure'),'A','B'],values)+notes.map(note=>'<p>'+note+'</p>').join('');
   const i=Math.round(p.mm*p.xi/r[0].dx);
   node('properties').textContent='τclose(ξ) = 150 '+(p.gradient<0?'−':'+')+' '+Math.abs(p.gradient)+' (ξ − '+fmt(.5)+') ms\u2003σi = '+fmt(r[0].si,4)+' S/m\u2003σe = '+fmt(r[0].se,4)+' S/m\u2003D = '+fmt(r[0].D,3)+' mm²/ms. '+('The vertical line marks the probe at x = ')+fmt(r[0].x[i])+' mm.';
   const cv=r.map(d=>fmt(d.speed,3)),at=r.map(d=>fmt(d.act[i])),rec=r.map(d=>fmt(d.rec[i])),ap=r.map(d=>d.rec[i]===null||d.act[i]===null?'—':fmt(d.rec[i]-d.act[i]));
   node('probe').innerHTML=table([('Measure'),('Homogeneous'),('Gradient')],[['τclose (ms)',...r.map(d=>fmt(d.tau[i]))],[('Activation')+' (ms)',...at],[('Recovery')+' (ms)',...rec],['APD90 (ms)',...ap],[('Speed')+' (m/s)',...cv]])+
     (r.some(d=>d.rec.some(z=>z===null))?'<p>'+('Incomplete recovery. Unmeasured segments are omitted.')+'</p>':'');
   plots();
 }
 async function restore(){
   const input=node('import'),file=input.files[0];input.value='';if(!file)return;
   try{
     if(file.size>16000000)throw Error('size');
     const d=await readSession11(file);
     if(!['MULE-M 1.1 • cell-cable/1','MULE-M 1.1.1 • cell-cable/1','MULE-M 1.2.0 • cell-cable/1','MULE-M 1.2.1 • cell-cable/1','MULE-M 1.2.2 • cell-cable/1','MULE-M 1.2.3 • cell-cable/1','MULE-M 1.3.0 • cell-cable/1','MULE-M 1.3.1 • cell-cable/1','MULE-M 1.3.2 • cell-cable/1','MULE-M 1.3.3 • cell-cable/1','MULE-M 1.3.4 • cell-cable/1','MULE-M 1.3.5 • cell-cable/1','MULE-M 1.4.0 • cell-cable/1','MULE-M 1.4.1 • cell-cable/1','MULE-M 1.4.2 • cell-cable/1','MULE-M 1.5.0 • cell-cable/1','MULE-M 1.5.1 • cell-cable/1','MULE-M 1.5.2 • cell-cable/1','MULE-M 1.6.0 • cell-cable/1','MULE-M 1.6.1 • cell-cable/1','MULE-M 1.7.0 • cell-cable/1','MULE-M 1.8.0 • cell-cable/1','MULE-M 1.8.1 • cell-cable/1','MULE-M 1.8.2 • cell-cable/1','MULE-M 1.9.0 • cell-cable/1','MULE-M 1.9.1 • cell-cable/1','MULE-M 1.9.2 • cell-cable/1','MULE-M 1.10.0 • cell-cable/1','MULE-M 1.11.0 • cell-cable/1','MULE-M 1.11.1 • cell-cable/1','MULE-M 1.12.0 • cell-cable/1','MULE-M 1.12.1 • cell-cable/1','MULE-M 1.12.2 • cell-cable/1','MULE-M 1.13.0-rc.1 • cell-cable/1','MULE-M 1.13.0-rc.2 • cell-cable/1','MULE-M 1.13.0-rc.3 • cell-cable/1','MULE-M 1.13.0 • cell-cable/1','MULE-M 1.14.0 • cell-cable/1','MULE-M 1.14.1 • cell-cable/1','MULE-M 1.15.0 • cell-cable/1','MULE-M 1.16.0 • cell-cable/1','MULE-M 1.17.0 • cell-cable/1','MULE-M 1.17.1 • cell-cable/1','MULE-M 1.18.0 • cell-cable/1','MULE-M 1.18.1 • cell-cable/1','MULE-M 1.19.0 • cell-cable/1','MULE-M 1.20.0 • cell-cable/1','MULE-M 1.21.0 • cell-cable/1','MULE-M 1.21.1 • cell-cable/1','MULE-M 1.21.2 • cell-cable/1','MULE-M 1.21.3 • cell-cable/1','MULE-M 1.21.4 • cell-cable/1','MULE-M 1.21.5 • cell-cable/1','MULE-M 1.21.6 • cell-cable/1'].includes(d.version)||!d.p||!Array.isArray(d.cell)||!Array.isArray(d.cable))throw Error('schema');
     const changes=[];
     for(const k of Object.keys(get())){
       const v=d.p[k];
       if(d.p.kind==='ms'&&['a','b','kr','cal','ks'].includes(k)&&v===null)continue;
       if(['kind','direction'].includes(k)?typeof v!=='string':!Number.isFinite(v))throw Error('type');
       if(!Array.from(node(k).options).some(o=>o.value===String(v)))throw Error('range');
       changes.push([node(k),v]);
     }
     for(const [el,v] of changes)el.value=v;
     run(d);
   }catch{node('status').textContent=('Choose a valid cell and cable JSON file no larger than 16 MB.');}
 }
 function save(){
   if(!last)return;
   const url=URL.createObjectURL(new Blob([JSON.stringify({...last,credits:{ord:typeof credits11==='undefined'?'CellML e65b98c · CC BY 3.0 · doi:10.1371/journal.pcbi.1002061':credits11.ord,ms:'Mitchell and Schaeffer · doi:10.1016/S0092-8240(03)00041-7'},view:{language:('en'),frame_ms:+node('time').value,current:last.cell[0].names[node('current').selectedIndex]}})],{type:'application/json'}));
   const a=document.createElement('a');a.href=url;a.download='MULE-M-1.21.6-'+(('cell-cable'))+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);
 }
 function activate(){if(location.hash==='#tejido')detail.open=true;if(detail.open&&!ready)build();}
 detail.addEventListener('toggle',()=>{if(detail.open&&!ready)build();else if(!detail.open&&busy)cancel()});
 window.addEventListener('hashchange',activate);
 window.addEventListener('pagehide',()=>{if(busy)cancel()});
 activate();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',initCells,{once:true});else initCells();
})();
