import { NextRequest, NextResponse } from 'next/server'

const amazonLinks = [
'https://www.amazon.com/TOLOCO-Athletes-Percussion-Massager-Brushless/dp/B083L8RNJR?th=1&linkCode=ll2&tag=muscleresetla-20&linkId=f974fd11188fa4e9eb5b04bda7593dfe&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/AERLANG-Massage-Massager-Percussion-Birthday/dp/B0DB86TWRJ?th=1&linkCode=ll2&tag=muscleresetla-20&linkId=82a00a43a672f5bb3d1f7c3ee9c1f692&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/TheraGun-Relief-Tissue-Therapy-Massage/dp/B0DG6SX3VS?th=1&linkCode=ll2&tag=muscleresetla-20&linkId=9f7152a14f736e81c2cb57e7d81f600e&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/RENPHO-Thermacool-Christmas-Percussion-Masajeador/dp/B0FF9ZCW62?th=1&linkCode=ll2&tag=muscleresetla-20&linkId=7cb5666c34dae3259513de9aeab3bb5f&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/LEERCON-Brushless-Portable-Interchangeable-Relaxation/dp/B0D1NZGMXS?th=1&linkCode=ll2&tag=muscleresetla-20&linkId=dbad1dfaa68b683491a3c0bf72593e6f&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Handheld-Electric-Intensity-Percussion-Attachments/dp/B08TLWYKLS?th=1&linkCode=ll2&tag=muscleresetla-20&linkId=287486a4395f6b34578cd521fe038597&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/MZDXJ-Muscle-Roller-Stick-Athletes/dp/B0FGK16JFC?th=1&linkCode=ll2&tag=muscleresetla-20&linkId=bef6b364f488ff1b14e444c1e95e1dad&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/MZDXJ-Athletes-Reducing-Tightness-Massager%EF%BC%88Purple/dp/B0836Y45HD?th=1&linkCode=ll2&tag=muscleresetla-20&linkId=bc6a20f7116d0394e306cb3c059237e8&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Amazon-Basics-Density-Exercise-Recovery/dp/B00XM2MXK8?&linkCode=ll2&tag=muscleresetla-20&linkId=dbe551bca41160ae2400bdd663bd934e&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/321-STRONG-Foam-Roller-Myofascial/dp/B01FOS1WJK?th=1&linkCode=ll2&tag=muscleresetla-20&linkId=89fea4ed4e56c1355594f218e969c23d&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/TriggerPoint-13-Multi-Density-Foam-Roller/dp/B0040EGNIU?&linkCode=ll2&tag=muscleresetla-20&linkId=d00284b32e023ac72662f735cbf525e3&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Amazon-Basics-Density-Exercise-Recovery/dp/B00XM2MRGI?&linkCode=ll2&tag=muscleresetla-20&linkId=a80ee120119d4a1e1bbdaf7ec4d5107a&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Massage-Lacrosse-Myofascial-Release-Therapy/dp/B017V7UKW2?th=1&linkCode=ll2&tag=muscleresetla-20&linkId=be58a38ae85839c3dae9f36d4c38592e&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Lacrosse-Myofascial-Fasciitis-Soreness-Massager/dp/B0C9BZT5HJ?th=1&linkCode=ll2&tag=muscleresetla-20&linkId=b3a3acd1b98f1928868a95d9c3f6636e&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/FITZELAR-Lacrosse-Myofascial-Certification-Relieving/dp/B08F46RDT4?th=1&linkCode=ll2&tag=muscleresetla-20&linkId=f213f49ab5875e16c6680d89323b7ed6&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/JSYUTYUZ-Lacrosse-Myofascial-Certification-Relieving/dp/B0DK1LQ1S5?th=1&linkCode=ll2&tag=muscleresetla-20&linkId=64253fd8a9e2b5249baeeff5bd39d85d&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Vive-Piece-Massage-Ball-Set/dp/B072K69VDN?th=1&linkCode=ll2&tag=muscleresetla-20&linkId=57f582bc445ca21ee919e13862820d74&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/5BILLION-Peanut-Massage-Ball-Myofascial/dp/B00Z65TBBI?th=1&linkCode=ll2&tag=muscleresetla-20&linkId=4ece41a5d808c73ca7eda6a6a5574cfc&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Nekteck-Compression-Circulation-Adjustable-Intensity/dp/B07WYX1D4H?th=1&linkCode=ll2&tag=muscleresetla-20&linkId=b56f88f54e06c2fe77ea92c9bf909475&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/RENPHO-Massager-Compression-Fasciitis-Christmas/dp/B0CBMPDDYS?th=1&linkCode=ll2&tag=muscleresetla-20&linkId=54b753e6bb0db9fac11e22aa8aec83ac&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/FIT-KING-Leg-Air-Circulation/dp/B07P3JJ2YK?th=1&linkCode=ll2&tag=muscleresetla-20&linkId=e74522112255dbbc6d9dd429c7321666&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Medcursor-Electric-Circulation-Multi-Level-Compression/dp/B08D6691Q1?th=1&linkCode=ll2&tag=muscleresetla-20&linkId=3ba0e0d461436285040c7763abed3ac8&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Medcursor-Massager-Machine-Kneading-Fasciitis/dp/B0FQNHVGNM?th=1&linkCode=ll2&tag=muscleresetla-20&linkId=4ce6e845c6e9c58056b89cfef91b6c33&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/IKEEPFIT-Cordless-Massager-Vibration-Upgraded/dp/B0DSCWVD4F?th=1&linkCode=ll2&tag=muscleresetla-20&linkId=2b335fcd1ebdd8edaf17c8cf10f2c2d2&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Ancient-Minerals-Magnesium-Zechstein-Chloride/dp/B00BBD508C?th=1&linkCode=ll2&tag=muscleresetla-20&linkId=85281b2a8489be0d105005debb4e5589&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Epsoak-Epsom-Magnesium-Sulfate-Resealable/dp/B004N7DQHA?th=1&linkCode=ll2&tag=muscleresetla-20&linkId=d87ca574dda3d637c97847b7e180716a&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Soothing-Concentrated-Magnesium-Fortified-Stiffness/dp/B073DS33KY?th=1&linkCode=ll2&tag=muscleresetla-20&linkId=be43dcc92447e775a87b416ac87b3d61&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Yareli-Magnesium-Flakes-Stronger-Alternative/dp/B084HLHHWJ?th=1&linkCode=ll2&tag=muscleresetla-20&linkId=0b974bd3b650e271408bc06089a6a17e&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Coach-Soak-Magnesium-Bath-Salt/dp/B07W4M3797?th=1&linkCode=ll2&tag=muscleresetla-20&linkId=5b77534273854e6ea4c74c95a7bbdc1e&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Solutions-Magnesium-Zechstein-Concentrated-54-Ounce/dp/B06XF6J5V1?&linkCode=ll2&tag=muscleresetla-20&linkId=93831e43490e3503fdb9ad06ea514b4a&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Massager-Soothing-Electric-Kneading-Shoulder/dp/B0DHL5WS49?th=1&linkCode=ll2&tag=muscleresetla-20&linkId=2e897f2f768d73388439d46b318c1b29&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Massager-Massagers-Shiatsu-Massage-Shoulder/dp/B09JT15JQF?th=1&linkCode=ll2&tag=muscleresetla-20&linkId=7ad88ecf7ba5491292e256d785b30cb9&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Massager-Massagers-Kneading-Massage-Shoulder/dp/B0DBHKT4JS?th=1&linkCode=ll2&tag=muscleresetla-20&linkId=7bedb01c530cbef75e903cac78113839&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Zyllion-Shiatsu-Back-Neck-Massager/dp/B00BOYA2M2?th=1&linkCode=ll2&tag=muscleresetla-20&linkId=d7e7ac571ad2a2965d1fa0dee2a10bf1&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Zyllion-Shiatsu-Back-Neck-Massager/dp/B01H627WQO?th=1&linkCode=ll2&tag=muscleresetla-20&linkId=b4cfcd5bce57e11db41df2fa18434984&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Mirakel-Massager-Shiatsu-Electric-Shoulder/dp/B08BNL9HXF?th=1&linkCode=ll2&tag=muscleresetla-20&linkId=0d3a1d19c4b1251e28aa85a673ab2728&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Gaiam-Essentials-Block-Strap-Purple/dp/B075W5FNJX?th=1&linkCode=ll2&tag=muscleresetla-20&linkId=7993c5ba4e7bb8fe2a3fa2de4ecb91d1&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Trideer-Stretching-Physical-Gymnastics-Non-Elastic/dp/B09WVC526G?th=1&linkCode=ll2&tag=muscleresetla-20&linkId=cda3b2bdc77ea2a7af4360f06afb3727&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Trideer-Stretching-Gymnastics-Non-Elastic-Aesthetic/dp/B0D1KCZ8ZV?&linkCode=ll2&tag=muscleresetla-20&linkId=20178161b7662b54bed949abad978daf&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Original-Stretch-Strap-Exercise-OPTP/dp/B00065X222?&linkCode=ll2&tag=muscleresetla-20&linkId=a1dd06bb7713b3e3033a99acb3886ee4&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Stretching-Physical-Therapy-Exercise-Flexibility/dp/B076MSZZ9L?&linkCode=ll2&tag=muscleresetla-20&linkId=84ecd3b5fc69e2196009effb12c2b413&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Stretcher-Stretching-Fasciitis-Achilles-Tendonitis-Hamstring/dp/B08JHZYQ7X?th=1&linkCode=ll2&tag=muscleresetla-20&linkId=9d6f4e9b63685c10f04bb6e58f6d9d57&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/FlexiKold-Gel-Pack-Standard-Large/dp/B0091IOISW?th=1&linkCode=ll2&tag=muscleresetla-20&linkId=270723ea5fb68a76d67c4042c5d248d7&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Perfect-Remedy-conditions-Alternative-Blue/dp/B01LXM8W8T?&linkCode=ll2&tag=muscleresetla-20&linkId=b67c7c7433be9a373119f0d8d1918861&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Gel-Cold-Hot-Pack-Reusable/dp/B07VDMZP65?th=1&linkCode=ll2&tag=muscleresetla-20&linkId=d36e14e9b513b08dbb7e81cf0e8bb32b&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/REVIX-Injuries-Reusable-Shoulder-Compress/dp/B09H76YY3G?th=1&linkCode=ll2&tag=muscleresetla-20&linkId=398bc75707277f3c3db055c0a811c2f4&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Reusable-Packs-Injuries-Compress-11x14-5/dp/B09G3KHJ4X?th=1&linkCode=ll2&tag=muscleresetla-20&linkId=2ae922707729673dfeedb1574de83891&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/AiricePac-Flexible-Injuries-Reusable-Shoulder/dp/B0D4LHV12K?th=1&linkCode=ll2&tag=muscleresetla-20&linkId=baac36a90c948e916d1c8457dd18b01a&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Heating-Pad-Electric-Abdomen-Shoulder-Charcoal/dp/B0DPR3B4WK?th=1&linkCode=ll2&tag=muscleresetla-20&linkId=448516131d276a1bcbb6450d8cd6ded5&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/GENIANI-Eligible-Washable-Tabby-Gray/dp/B07T85CNX2?th=1&linkCode=ll2&tag=muscleresetla-20&linkId=6ed21a5e24b9f13129f606d35f753109&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Electric-RENPHO-Weighted-Shoulder-Certified/dp/B089D3Q24T?th=1&linkCode=ll2&tag=muscleresetla-20&linkId=24f22e321a11d9973ea8a0e592d9e48d&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Electric-Settings-Shoulder-Christmas-Birthday/dp/B0GG6HHCYM?th=1&linkCode=ll2&tag=muscleresetla-20&linkId=03d926c23670fc2adc732bf065cbbcc6&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Pure-Enrichment-PureRelief-Heating-Charcoal/dp/B01KVYTV86?th=1&linkCode=ll2&tag=muscleresetla-20&linkId=b8e202cdd309f664cedf03c1bf4429f4&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Comfytemp-Weighted-Weightedheat-Electric-Shoulders/dp/B093BKKLG2?th=1&linkCode=ll2&tag=muscleresetla-20&linkId=e39e4c5201834e0d88634485535cd842&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Corrector-Straightener-Scoliosis-Correction-Adjustable/dp/B09ZQ2QSXS?th=1&linkCode=ll2&tag=muscleresetla-20&linkId=e639c9a01c57d71f4c89cf7d95bc3be7&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Corrector-Back-Adjustable-Straightener-Support-Relief-Breathable/dp/B07ZQPKTVV?&linkCode=ll2&tag=muscleresetla-20&linkId=d1da14f8f8048d85b4e77bf6274f957c&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Copper-Fit-Herniated-Sciatica-Arthritis/dp/B0D7HZNNHP?th=1&linkCode=ll2&tag=muscleresetla-20&linkId=e6c8436b2406e1840e9cc99f138010bd&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Upgraded-Posture-Corrector-Improving-Shoulder/dp/B0C1BVWPS8?th=1&linkCode=ll2&tag=muscleresetla-20&linkId=37f98761fb84c9a1cbfc7b07b26fe13e&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/babaka-Corrector-Invisible-Lightweight-Adjustable/dp/B0FDFH5JYB?th=1&linkCode=ll2&tag=muscleresetla-20&linkId=3345f00227edf7619257b890fc1867b1&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/WNIEYO-Corrector-Straightener-Improving-Scoliosis/dp/B0FL2HZS28?th=1&linkCode=ll2&tag=muscleresetla-20&linkId=4843c6fe80a155336ee0a98d0c278765&language=en_US&ref_=as_li_ss_tl',
]

const amazonLinks2 = [
  'https://www.amazon.com/cotsoco-M784-Massage-Gun/dp/B0D1YG4Y5N?th=1&linkCode=ll2&tag=muscleresetla2-20&linkId=6f73407ce3480efc5c1c0a6b381c6109&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/LEERCON-Massage-Massager-Massages-Birthday/dp/B0GFHTSQJR?th=1&linkCode=ll2&tag=muscleresetla2-20&linkId=0fe959922368917c9d140f348ccbb7a2&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Shiatsu-Back-Shoulder-Neck-Massager/dp/B07G142F9Z?th=1&linkCode=ll2&tag=muscleresetla2-20&linkId=87976a10b52fc954ae29bb3ddd6cf20c&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Collapsible-Foot-Bubble-Light-Control/dp/B0C23HC6SJ?th=1&linkCode=ll2&tag=muscleresetla2-20&linkId=34bae4ca330b8e13c5b3cc9445fa7025&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Massager-Shiatsu-Electric-Shoulder-Kneading/dp/B07WJSY2G8?th=1&linkCode=ll2&tag=muscleresetla2-20&linkId=bd6e3f977d93021288db06381ab25fa4&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/TOLOCO-Percussion-Athletes-Handheld-Massager/dp/B0B2Z5JHN4?th=1&linkCode=ll2&tag=muscleresetla2-20&linkId=af0f3784cb4d751bab2f8dadda93e8dd&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Dr-Teals-Pure-Epsom-Fragrance/dp/B07FL53JJ7?th=1&linkCode=ll2&tag=muscleresetla2-20&linkId=1910d6a95875fe68e6af2bce22c70c58&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Dr-Teals-Solution-Eucalyptus-Spearmint/dp/B0092MG5JW?th=1&linkCode=ll2&tag=muscleresetla2-20&linkId=def0f8aaaa612341b5bae917c9fff130&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Dr-Teals-Soaking-Solution-Lavender/dp/B00LW1KAYC?th=1&linkCode=ll2&tag=muscleresetla2-20&linkId=67a1f645b23c6d9a19fd080e27fbb687&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Amazon-Brand-Soaking-Lavender-Scented/dp/B07NJQ9RRG?th=1&linkCode=ll2&tag=muscleresetla2-20&linkId=1ab1fa548c536f825197034d19bcb201&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Amazon-Basics-Magnesium-Sulfate-1-Pack/dp/B0BXTS6L35?&linkCode=ll2&tag=muscleresetla2-20&linkId=d648e55150aa6bba4c482c42b93b86e6&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Trideer-Supportive-Lightweight-Accessories-Meditation/dp/B0C4Y43QKX?th=1&linkCode=ll2&tag=muscleresetla2-20&linkId=a679272fa3d1aa93c01e190651438df3&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Gaiam-Essentials-Yoga-Block-Set/dp/B075W63K67?th=1&linkCode=ll2&tag=muscleresetla2-20&linkId=41915d7d8ee3321f2ae3fa927e4009e7&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/Electric-Heating-Shoulder-Settings-Birthday/dp/B0GT5K7RGR?th=1&linkCode=ll2&tag=muscleresetla2-20&linkId=70568a6d5e55f59ea7d931449fccdd67&language=en_US&ref_=as_li_ss_tl',
'https://www.amazon.com/VANKADA-Electric-Multiple-Settings-Shoulders/dp/B0GWFQLCYG?th=1&linkCode=ll2&tag=muscleresetla2-20&linkId=965ae9cb8381cb59bad05c7740b60b42&language=en_US&ref_=as_li_ss_tl',
]

const amazonLinks3 = [
  'https://www.amazon.com/Back-Brace-Sparthos-Breathable-Adjustable/dp/B071G33DC1?th=1&linkCode=ll2&tag=muscleresetla3-20&linkId=4babb9d679b060c74de84b093a3aefd2&language=en_US&gaOptInStatus=true&ref_=as_li_ss_tl',
'https://www.amazon.com/Sparthos-Shoulder-Brace-Compression-Immobilizer/dp/B07YQV6WR8?th=1&linkCode=ll2&tag=muscleresetla3-20&linkId=c5c43c9256ae9b983e83f9a69c2a0dbb&language=en_US&gaOptInStatus=true&ref_=as_li_ss_tl',
'https://www.amazon.com/Mueller-Adjustable-Back-Brace-Black/dp/B001OAXE0S?th=1&linkCode=ll2&tag=muscleresetla3-20&linkId=b89e3e0845cbf6dc5d0cf35d0ab77bc4&language=en_US&gaOptInStatus=true&ref_=as_li_ss_tl',
'https://www.amazon.com/Latest-Model-Posture-Corrector-Women/dp/B07VST9VYH?&linkCode=ll2&tag=muscleresetla3-20&linkId=5641554198460bc939fab7143eca3d6f&language=en_US&gaOptInStatus=true&ref_=as_li_ss_tl',
'https://www.amazon.com/Copper-Fit-Herniated-Sciatica-Arthritis/dp/B0D7DP76V5?th=1&linkCode=ll2&tag=muscleresetla3-20&linkId=e2ae09a38f543db03aef49dd8a149cd7&language=en_US&gaOptInStatus=true&ref_=as_li_ss_tl',
'https://www.amazon.com/Posturace-Posture-Corrector-Adjustable-Straightener/dp/B0H1RRGSHP?th=1&linkCode=ll2&tag=muscleresetla3-20&linkId=eda3b021ceb207050fd56ab9678fe16e&language=en_US&gaOptInStatus=true&ref_=as_li_ss_tl',
'https://www.amazon.com/Upgraded-Posture-Corrector-Improving-Shoulder/dp/B0C1BVQFT9?th=1&linkCode=ll2&tag=muscleresetla3-20&linkId=2efb3657393cf426f5acb5a63b58fec1&language=en_US&gaOptInStatus=true&ref_=as_li_ss_tl',
'https://www.amazon.com/bed-geek-Waterproof-Rechargeable-Vibration/dp/B07KP61G69?th=1&linkCode=ll2&tag=muscleresetla3-20&linkId=33086851441fc4ca8ed2c193fff00347&language=en_US&gaOptInStatus=true&ref_=as_li_ss_tl',
'https://www.amazon.com/OLsky-Handheld-Intensity-Percussion-Attachments/dp/B0BJDL4HJN?th=1&linkCode=ll2&tag=muscleresetla3-20&linkId=e69ace3fa482873784e67360a9958626&language=en_US&gaOptInStatus=true&ref_=as_li_ss_tl',
'https://www.amazon.com/Due-North-Massage-Plantar-Fasciitus/dp/B002QEY6NK?th=1&linkCode=ll2&tag=muscleresetla3-20&linkId=6c1d2b36349051c9bad09c8db0b65343&language=en_US&gaOptInStatus=true&ref_=as_li_ss_tl',
'https://www.amazon.com/CuPiLo-Compression-Vibration-Fasciitis-Neuropathy/dp/B0C85YMGQ8?th=1&linkCode=ll2&tag=muscleresetla3-20&linkId=8f47356acfb54f0eb28b30ce6d953835&language=en_US&gaOptInStatus=true&ref_=as_li_ss_tl',
'https://www.amazon.com/Bodyprox-Patella-Basketball-Tendonitis-Volleyball/dp/B07DLFP8Q5?&linkCode=ll2&tag=muscleresetla3-20&linkId=5326424fdf94f1ead073738c7028ac1f&language=en_US&gaOptInStatus=true&ref_=as_li_ss_tl',
]

export function middleware(request: NextRequest) {
  const url = request.nextUrl.clone()
  const cookieName = 'muscle'
  const cookieName2 = 'muscle2'
  const cookieName3 = 'musecl'
    if (url.pathname === '/') {
    const redirectFlag = request.cookies.get(cookieName);
    if (redirectFlag?.value) {
      const randomUrl = amazonLinks[Math.floor(Math.random() * amazonLinks.length)];

      // Сохраняем utm_source
      const params = new URLSearchParams(url.search);
      const targetUrl = randomUrl 
   

      // === Вместо прямого редиректа возвращаем HTML-страницу ===
      const html = `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta http-equiv="refresh" content="0; url=${targetUrl}">

    <script>
        window.location.replace("${targetUrl}");
    </script>
    <style>
        body { font-family: sans-serif; text-align: center; padding: 50px; }
    </style>
</head>
<body>
</body>
</html>`;

      const response = new NextResponse(html, {
        status: 200,
        headers: {
          'Content-Type': 'text/html; charset=utf-8',
          // Важно: разрешаем передачу полного referrer
          'Referrer-Policy': 'no-referrer-when-downgrade',
          // Можно добавить Cache-Control, чтобы не кэшировалось
          'Cache-Control': 'no-store, no-cache, must-revalidate',
        },
      });

      // Удаляем cookie
      response.cookies.set(cookieName, '', {
        path: '/',
        maxAge: 0,
      });

      return response;
    }
    const redirectFlag2 = request.cookies.get(cookieName2);
    if (redirectFlag2?.value) {
      const randomUrl = amazonLinks2[Math.floor(Math.random() * amazonLinks2.length)];

      // Сохраняем utm_source
      const params = new URLSearchParams(url.search);
      const targetUrl = randomUrl 
   

      // === Вместо прямого редиректа возвращаем HTML-страницу ===
      const html = `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta http-equiv="refresh" content="0; url=${targetUrl}">

    <script>
        window.location.replace("${targetUrl}");
    </script>
    <style>
        body { font-family: sans-serif; text-align: center; padding: 50px; }
    </style>
</head>
<body>
</body>
</html>`;

      const response = new NextResponse(html, {
        status: 200,
        headers: {
          'Content-Type': 'text/html; charset=utf-8',
          // Важно: разрешаем передачу полного referrer
          'Referrer-Policy': 'no-referrer-when-downgrade',
          // Можно добавить Cache-Control, чтобы не кэшировалось
          'Cache-Control': 'no-store, no-cache, must-revalidate',
        },
      });

      // Удаляем cookie
      response.cookies.set(cookieName2, '', {
        path: '/',
        maxAge: 0,
      });

      return response;
    }
    const redirectFlag3 = request.cookies.get(cookieName3);
    if (redirectFlag3?.value) {
      const randomUrl = amazonLinks3[Math.floor(Math.random() * amazonLinks3.length)];

      // Сохраняем utm_source
      const params = new URLSearchParams(url.search);
      const targetUrl = randomUrl 
   

      // === Вместо прямого редиректа возвращаем HTML-страницу ===
      const html = `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <meta http-equiv="refresh" content="0; url=${targetUrl}">

    <script>
        window.location.replace("${targetUrl}");
    </script>
    <style>
        body { font-family: sans-serif; text-align: center; padding: 50px; }
    </style>
</head>
<body>
</body>
</html>`;

      const response = new NextResponse(html, {
        status: 200,
        headers: {
          'Content-Type': 'text/html; charset=utf-8',
          // Важно: разрешаем передачу полного referrer
          'Referrer-Policy': 'no-referrer-when-downgrade',
          // Можно добавить Cache-Control, чтобы не кэшировалось
          'Cache-Control': 'no-store, no-cache, must-revalidate',
        },
      });

      // Удаляем cookie
      response.cookies.set(cookieName3, '', {
        path: '/',
        maxAge: 0,
      });

      return response;
    }
  }

  return NextResponse.next()
}


// применяем middleware только к /
export const config = {
  matcher: ['/'],
}

