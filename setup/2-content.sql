/*M!999999\- enable the sandbox mode */ 
-- MariaDB dump 10.19  Distrib 10.11.14-MariaDB, for debian-linux-gnu (x86_64)
--
-- Host: localhost    Database: dsfu
-- ------------------------------------------------------
-- Server version	10.11.14-MariaDB-0ubuntu0.24.04.1

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Dumping data for table `Event`
--

LOCK TABLES `Event` WRITE;
/*!40000 ALTER TABLE `Event` DISABLE KEYS */;
INSERT INTO `Event` VALUES ('cmxnrlyyp000h7d8nwa09mfjj','world-down-syndrome-day','World Down Syndrome Day','21 March, every year','21',NULL,'Kampala','Our biggest day: a celebration in Kampala with families, partners and friends, every year for more than 20 years.','For more than 20 years we have celebrated World Down Syndrome Day here in Kampala. Families, children, partners and friends come together to celebrate and raise awareness.\n\nThree copies of chromosome 21: that is Down syndrome, and that is why the day is 21 March.\n\n## What happens on the day\n\n- Families arrive in matching awareness T-shirts, and many mothers in bright kitenge.\n- Speeches from parents, partners and guests, with a theme for the year, such as “We decide” in 2022.\n- Schools join in. Pupils show off odd and colourful socks, the world-wide sign of the day.\n- Music, dancing and a celebration cake to finish.\n\n## How you can take part\n\nBring your family, wear your brightest socks, or offer to volunteer on the day. Call or WhatsApp us to find out this year’s place and time.','[\"/img/dsc01120.webp\",\"/img/dsc04341.webp\",\"/img/dsc01013.webp\",\"/img/img20210321144336.webp\",\"/img/dsc07439.webp\",\"/img/celebrations-to-mark-21st-march-world-down-syndroe-day-2018.webp\",\"/img/dsc08315.webp\",\"/img/dsc01093.webp\"]','/img/dsc08315.webp','sun',1,0,1,'2026-12-14 21:09:53.796');
INSERT INTO `Event` VALUES ('cmxnrlyyp000i7d8nyqwvpoou','awareness-month','Down Syndrome Awareness Month','October','Oct',NULL,'Kampala','We take the message on the road to different parts of Uganda.','The whole month of October is given to spreading the message about Down syndrome. We travel to different parts of the country to bring Down syndrome to light.\n\n## What happens during the month\n\n- Awareness walks through towns, with families, children and supporters.\n- Campaigns that explain what Down syndrome is, and that children with Down syndrome belong in school, in sport and in community life.\n- Visits to families and support groups outside Kampala.\n\n## Bring the month to your community\n\nIf your school, church or group would like to host us during October, get in touch and we will plan it together.','[\"/img/dosfubg1.webp\",\"/img/dsc00999.webp\",\"/img/dsc01093.webp\",\"/img/img20210321153832.webp\",\"/img/children-with-down-syndrome-and-parents-prepare-for-mt-elgon.webp\",\"/img/ds4.webp\"]','/img/dsc00999.webp','sky',0,1,1,'2026-12-14 21:09:53.797');
INSERT INTO `Event` VALUES ('cmxnrlyyp000j7d8nqynssw0u','fun-month','Fun month for children','November','Nov',NULL,'Kampala','Sport, music, art, dance, outings and a full hall at the talent expo.','November is fun month: a month of sports, music, art and dance for the children, with outings and plenty of laughter.\n\nFun and laughter are a basic part of every child’s life. Every child has the right to play, to perform and to win.\n\n## What happens during the month\n\n- An inclusive football day, with a medal for every player.\n- The talent expo, where children dance and perform on stage in front of a full hall.\n- Art, music and outings for children and their families.\n\n## Help make it happen\n\nFootballs, transport, prizes and volunteers all make fun month possible. Donate, or tell us how you would like to help.','[\"/img/dsc01491.webp\",\"/img/dsc01498.webp\",\"/img/dsc01531.webp\",\"/img/dsc01572.webp\",\"/img/dsc01544.webp\",\"/img/dsc06225.webp\",\"/img/dsc01566.webp\"]','/img/dsc01491.webp','pink',0,2,1,'2026-12-14 21:09:53.797');
/*!40000 ALTER TABLE `Event` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `HeroSlide`
--

LOCK TABLES `HeroSlide` WRITE;
/*!40000 ALTER TABLE `HeroSlide` DISABLE KEYS */;
INSERT INTO `HeroSlide` VALUES ('cmxnrlyyh00007d8ntdb1pclx','World Down Syndrome Day','Every child counts in Kampala','Families, children and partners gathered for World Down Syndrome Day under the theme “We decide”.','/img/dsc01120.webp','sky','Join us on 21 March','/events/world-down-syndrome-day',0,1);
INSERT INTO `HeroSlide` VALUES ('cmxnrlyyh00017d8nkuy8uix8','Inclusive sport','Medals, goals and a day on the pitch','At our football days every child plays, and every child goes home with a medal.','/img/dsc01572.webp','sun','Sport and fun','/what-we-do/sports',1,1);
INSERT INTO `HeroSlide` VALUES ('cmxnrlyyh00027d8nd4hdae1u','Health care','Doctors who know our children','Volunteer doctors check hearts, eyes and growth, and refer children who need surgery.','/img/dsc01663.webp','coral','Our health work','/what-we-do/health',2,1);
INSERT INTO `HeroSlide` VALUES ('cmxnrlyyh00037d8nhjyh6uax','Awareness','Out on the road every October','In blue T-shirts, families walk through towns to end the myths that keep children hidden.','/img/dsc00999.webp','mint','Read our story','/about',3,1);
INSERT INTO `HeroSlide` VALUES ('cmxnrlyyi00047d8nm26ye2p4','Talent expo','A stage, a crowd and a dance','Our talent expo gives children a stage of their own, in front of a full hall.','/img/dsc01498.webp','pink','View the gallery','/gallery',4,1);
/*!40000 ALTER TABLE `HeroSlide` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `Milestone`
--

LOCK TABLES `Milestone` WRITE;
/*!40000 ALTER TABLE `Milestone` DISABLE KEYS */;
INSERT INTO `Milestone` VALUES ('cmxnrlyz300537d8njl9pmqa6','2005','Where it begins','Down Syndrome Foundation Uganda starts its work with families of children with Down syndrome in Kampala.','/img/d7.webp','sun',0);
INSERT INTO `Milestone` VALUES ('cmxnrlyz300547d8n6pzah6l3','2009','Friends from abroad','Peggy Devine, president of Uganda Spirit USA, meets the founder members and a lasting partnership begins.','/img/ds5.webp','sky',1);
INSERT INTO `Milestone` VALUES ('cmxnrlyz300557d8nl125d3ji','2014','A voice for Africa','We join other country representatives in Johannesburg as a founder member of the Africa Down Syndrome Network.','/img/dsc04335.webp','mint',2);
INSERT INTO `Milestone` VALUES ('cmxnrlyz300567d8ncwkkj4ww','2018','Up Mount Elgon','Children and parents prepare to climb Mount Elgon to raise awareness.','/img/children-with-down-syndrome-and-parents-prepare-for-mt-elgon.webp','coral',3);
INSERT INTO `Milestone` VALUES ('cmxnrlyz300577d8n6zhc4e1g','Today','Groups in Kampala and Gulu','Support groups, health referrals, inclusive sport and income projects for families.','/img/ds2.webp','pink',4);
/*!40000 ALTER TABLE `Milestone` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `Page`
--

LOCK TABLES `Page` WRITE;
/*!40000 ALTER TABLE `Page` DISABLE KEYS */;
INSERT INTO `Page` VALUES ('cmxnrlyz6005c7d8njcddvcur','privacy','Privacy','How we look after the information you send us.','When you send a message, sign up for news or offer to volunteer, we keep your name and contact details so we can reply.\n\nWe never sell or share your details. Ask us at any time to see or delete what we hold about you.',NULL,'',1,'2026-12-14 21:08:43.986');
INSERT INTO `Page` VALUES ('cmxnrm1nh00007dc4bbwtcqho','about','Beside Uganda’s families since 2005','Health care, school, sport, skills and a community that understands, for every child with Down syndrome.','Down Syndrome Foundation Uganda began its work in **2005**, with families of children with Down syndrome in Kampala. Too many of these children grow up hidden, without the health care or schooling they need, and their parents often face that alone.\n\nWe work beside those families. Today we run support groups in **Kampala and Gulu**, arrange health checks and referrals, help children into school, raise awareness across Uganda and give children the chance to play sport, make music and dance.\n\n## How we work\n\n- **Health:** check-ups, referrals and heart surgery through partners such as Chain of Hope.\n- **School:** schools that welcome our children, and parents who can teach at home.\n- **Awareness:** walks, campaigns and a whole month each October.\n- **Advocacy:** in 2014 we became a founder member of the Africa Down Syndrome Network.\n- **Skills and income:** crafts, bee keeping and small projects so families can earn a living.\n- **Sport and fun:** football, music, art and dance, because every child has the right to play.\n\n## Friends near and far\n\nSince 2009 Uganda Spirit USA has stood with us, and today hospitals, networks and foundations in Uganda and around the world support the work.',NULL,'/img/dsc01582.webp',1,'2026-12-14 21:08:47.453');
/*!40000 ALTER TABLE `Page` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `Partner`
--

LOCK TABLES `Partner` WRITE;
/*!40000 ALTER TABLE `Partner` DISABLE KEYS */;
INSERT INTO `Partner` VALUES ('cmxnrlyz1004q7d8n3pu3k383','Down Syndrome International','/img/partners/dsi.png','',0);
INSERT INTO `Partner` VALUES ('cmxnrlyz1004r7d8npkw0l9bo','Global Down Syndrome Foundation','/img/partners/gdsf.png','',1);
INSERT INTO `Partner` VALUES ('cmxnrlyz1004s7d8ncfm5jbui','Africa Down Syndrome Network','/img/partners/adsn.png','',2);
INSERT INTO `Partner` VALUES ('cmxnrlyz1004t7d8nj6cc1q3x','Chain of Hope','/img/partners/chain-of-hope.png','',3);
INSERT INTO `Partner` VALUES ('cmxnrlyz1004u7d8nd2gwuqam','Uganda Heart Institute','/img/partners/uhi.png','',4);
INSERT INTO `Partner` VALUES ('cmxnrlyz1004v7d8nkibwl74q','Rowan’s Down Syndrome Awareness Centre','/img/partners/rowan.png','',5);
INSERT INTO `Partner` VALUES ('cmxnrlyz1004w7d8n5kx2vq4m','Down’s Syndrome Association','/img/partners/dsa.png','',6);
INSERT INTO `Partner` VALUES ('cmxnrlyz1004x7d8njmckylfd','Global Livingston Institute','/img/partners/gli.png','',7);
INSERT INTO `Partner` VALUES ('cmxnrlyz1004y7d8nc2d5se4u','World Patients Alliance','/img/partners/wpa.png','',8);
INSERT INTO `Partner` VALUES ('cmxnrlyz1004z7d8nf26c5xpr','Deborah Foundation','/img/partners/deborah.png','',9);
INSERT INTO `Partner` VALUES ('cmxnrlyz100507d8nef51cb8j','Charter for Change','/img/partners/c4c.png','',10);
INSERT INTO `Partner` VALUES ('cmxnrlyz100517d8nnifgmk2h','Disability Support International','/img/partners/disability-support.png','',11);
INSERT INTO `Partner` VALUES ('cmxnrlyz100527d8nd0sftzl9','Brood Uganda Ltd','/img/partners/brood.png','',12);
/*!40000 ALTER TABLE `Partner` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `Photo`
--

LOCK TABLES `Photo` WRITE;
/*!40000 ALTER TABLE `Photo` DISABLE KEYS */;
INSERT INTO `Photo` VALUES ('cmxnrlyyu000l7d8n2b7y74nd','/img/celebrations-to-mark-21st-march-world-down-syndroe-day-2018.webp','Celebrations to mark World Down Syndrome Day, 2018','awareness',0,100,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu000m7d8nyrbonkw5','/img/children-with-down-syndrome-and-parents-prepare-for-mt-elgon.webp','Children and parents prepare to climb Mount Elgon to raise awareness','awareness',0,101,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu000n7d8n9laoo4pv','/img/dsc00934.webp','','families',0,102,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu000o7d8nihu6i5wy','/img/dsc00943.webp','','families',0,103,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu000p7d8n9gx01u55','/img/dsc00953.webp','','awareness',0,104,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu000q7d8ns8eptxta','/img/dsc00956.webp','','awareness',0,105,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu000r7d8nouqekcp6','/img/dsc00978.webp','','awareness',0,106,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu000s7d8nii069xui','/img/dsc00998.webp','','awareness',0,107,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu000t7d8ntsgmm22p','/img/dsc00999.webp','Families line up in blue awareness T-shirts','awareness',1,20,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu000u7d8nuvvobkqk','/img/dsc01013.webp','Cutting the cake at the World Down Syndrome Day celebration','awareness',1,10,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu000v7d8ngfzhd07h','/img/dsc01014.webp','','awareness',0,110,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu000w7d8nq9rdu47b','/img/dsc01018.webp','','awareness',0,111,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu000x7d8nfgwms0bd','/img/dsc01032.webp','','awareness',0,112,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu000y7d8n8d37apdw','/img/dsc01033.webp','','awareness',0,113,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu000z7d8n6ezasu2u','/img/dsc01065.webp','','awareness',0,114,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu00107d8n68trsl84','/img/dsc01067.webp','Beaded jewellery made by mothers in the skills programme','families',1,6,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu00117d8nw9x319i7','/img/dsc01093.webp','Mothers in bright kitenge at the awareness day','awareness',1,7,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu00127d8n829eqw4v','/img/dsc01098.webp','','awareness',0,117,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu00137d8nqzuk0wvb','/img/dsc01099.webp','','awareness',0,118,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu00147d8nakeb8zan','/img/dsc01120.webp','Children and families at World Down Syndrome Day 2022, theme “We decide”','awareness',1,0,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu00157d8nhb6vfgrs','/img/dsc01156.webp','','partners',0,120,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu00167d8niv3vgfk7','/img/dsc01178.webp','','partners',0,121,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu00177d8nc3l8boho','/img/dsc01179.webp','','partners',0,122,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu00187d8n25y21j22','/img/dsc01184.webp','','partners',0,123,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu00197d8nw5otf9vj','/img/dsc01185.webp','','partners',0,124,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu001a7d8nzzjnqj0d','/img/dsc01205.webp','','partners',0,125,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu001b7d8npyo67fhf','/img/dsc01218.webp','','partners',0,126,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu001c7d8n9fyo7i5o','/img/dsc01229.webp','','partners',0,127,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu001d7d8nm1u4tio8','/img/dsc01232.webp','','partners',0,128,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu001e7d8nvepz14sn','/img/dsc01233.webp','','partners',0,129,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu001f7d8n7qwqllys','/img/dsc01243.webp','','partners',0,130,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu001g7d8nhv12dzcx','/img/dsc01244.webp','','partners',0,131,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu001h7d8npd8ihh2u','/img/dsc01251.webp','','partners',0,132,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu001i7d8n10pxo6gm','/img/dsc01326.webp','','families',0,133,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu001j7d8nskb9i57b','/img/dsc01328.webp','','families',0,134,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu001k7d8nmtxvujz1','/img/dsc01329.webp','','families',0,135,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu001l7d8nyjwcw39w','/img/dsc01443.webp','','families',0,136,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu001m7d8n4dsbfoh6','/img/dsc01453.webp','','partners',0,137,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu001n7d8n6339uybs','/img/dsc01454.webp','','partners',0,138,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu001o7d8nvqlbskek','/img/dsc01463.webp','','awareness',0,139,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu001p7d8nc05u0dmp','/img/dsc01473.webp','','awareness',0,140,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu001q7d8nryof9a77','/img/dsc01491.webp','A full hall cheers at the talent expo','sport',1,17,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu001r7d8ntfk8git0','/img/dsc01498.webp','Children dance on stage at the talent expo','sport',1,9,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu001s7d8nlj5efssq','/img/dsc01504.webp','','sport',0,143,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu001t7d8n7689ac86','/img/dsc01513.webp','','sport',0,144,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu001u7d8n66z51jsu','/img/dsc01531.webp','Our footballers line up before the inclusive football day','sport',1,1,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu001v7d8nco7wk8rk','/img/dsc01532.webp','','sport',0,146,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu001w7d8nov572zj0','/img/dsc01533.webp','','sport',0,147,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu001x7d8n6n67n13m','/img/dsc01540.webp','','sport',0,148,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu001y7d8nxz4fyevy','/img/dsc01543.webp','','sport',0,149,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu001z7d8na0097v3w','/img/dsc01544.webp','Trophies and medals waiting for the winners','sport',1,5,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu00207d8nek0bjmep','/img/dsc01550.webp','','sport',0,151,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu00217d8nkjm9fwnd','/img/dsc01554.webp','','sport',0,152,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu00227d8nndrd31qx','/img/dsc01559.webp','','sport',0,153,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu00237d8nnqoiifgi','/img/dsc01560.webp','','sport',0,154,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu00247d8nxk84fvw1','/img/dsc01562.webp','','sport',0,155,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu00257d8nh63x7wno','/img/dsc01565.webp','','sport',0,156,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu00267d8njbfpla75','/img/dsc01565-copy.webp','','sport',0,157,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu00277d8nehzpqhek','/img/dsc01566.webp','','sport',0,158,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu00287d8nubnbijaf','/img/dsc01571.webp','','sport',0,159,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu00297d8n1phbv7fh','/img/dsc01572.webp','Young footballers receive their medals','sport',1,19,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu002a7d8n41ztf64v','/img/dsc01574.webp','','sport',0,161,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu002b7d8nbj3lej1v','/img/dsc01576.webp','','sport',0,162,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu002c7d8ndpuy7y82','/img/dsc01582.webp','Strength in love: nurturing boundless possibilities','families',0,163,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu002d7d8n79wjjnt5','/img/dsc01587.webp','','families',0,164,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu002e7d8n9svnyghc','/img/dsc01610.webp','','health',0,165,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu002f7d8nhimzpyrf','/img/dsc01619.webp','','health',0,166,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu002g7d8nfq1ihoff','/img/dsc01639.webp','A home visit from the health team','health',1,3,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu002h7d8n8qo842ek','/img/dsc01650.webp','','health',0,168,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu002i7d8ntto6jtyg','/img/dsc01663.webp','Volunteer doctors examine a boy during a health check','health',1,18,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu002j7d8ngwr9fr8k','/img/dsc01715.webp','','families',0,170,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu002k7d8n055nwjc4','/img/dsc04335.webp','Founder members and country representatives of the Africa Down Syndrome Network, Johannesburg 2014','partners',0,171,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu002l7d8nhlrhe98f','/img/dsc04341.webp','“Be different, make a difference”: World Down Syndrome Day in Kampala','awareness',1,4,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu002m7d8nbkqu7mw4','/img/dsc05142.webp','','families',0,173,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu002n7d8np6h5z4n0','/img/dsc05158.webp','','families',0,174,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu002o7d8npuxi1hqx','/img/dsc05551.webp','','partners',0,175,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu002p7d8ntxtmjcj9','/img/dsc05571.webp','Outside the head office in Mutungo','families',1,16,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu002q7d8nj8v6n6nj','/img/dsc06225.webp','Parents and children with new footballs','families',1,13,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu002r7d8n2bt1r31f','/img/dsc06273.webp','','partners',0,178,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu002s7d8npwjad38s','/img/dsc06493.webp','Unconditional love, every step of the journey','families',0,179,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu002t7d8nizyurwa8','/img/dsc07190.webp','','families',0,180,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu002u7d8nsm3gwrwu','/img/dsc07420.webp','','families',0,181,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu002v7d8nhku6cdh2','/img/dsc07433.webp','','families',0,182,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu002w7d8npymy9q6m','/img/dsc07439.webp','Pupils in uniform show their socks for World Down Syndrome Day','awareness',1,15,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu002x7d8nx3k7esnm','/img/dsc07810.webp','','partners',0,184,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu002y7d8nvwxcw7y5','/img/dsc07813.webp','','partners',0,185,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu002z7d8n8pmaxu0m','/img/dsc08032.webp','','families',0,186,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu00307d8nenl8gvdt','/img/dsc08037.webp','','partners',0,187,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu00317d8naujfk3c9','/img/dsc08090.webp','','families',0,188,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu00327d8npy5gmioe','/img/dsc08100.webp','','families',0,189,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu00337d8nw4xxt9hm','/img/dsc08103.webp','Children colour and draw at a learning session','families',1,11,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu00347d8ngmkz1025','/img/dsc08134.webp','','partners',0,191,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu00357d8n3ueha63e','/img/dsc08135.webp','','partners',0,192,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu00367d8nmfz2gm6h','/img/dsc08145.webp','','partners',0,193,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu00377d8nry0w5sd7','/img/dsc08148.webp','','partners',0,194,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu00387d8nfg6upqpy','/img/dsc08152.webp','','families',0,195,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu00397d8nln8g6jn6','/img/dsc08164.webp','','partners',0,196,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu003a7d8n4fdr9vdz','/img/dsc08167.webp','','partners',0,197,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu003b7d8nvu6ke0w4','/img/dsc08180.webp','','awareness',0,198,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu003c7d8n2lez41bu','/img/dsc08182.webp','A Down syndrome champion promotes free treatment week, 18 to 22 March','health',1,14,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu003d7d8nhzy447md','/img/dsc08247.webp','','awareness',0,200,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu003e7d8nwu6wkqjf','/img/dsc08315.webp','A speaker on the red carpet at World Down Syndrome Day','awareness',1,25,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu003f7d8n14u83w0x','/img/dsc08320.webp','','awareness',0,202,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu003g7d8n6yk00e16','/img/dsc08381.webp','','partners',0,203,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu003h7d8nrxhsyo9q','/img/dsc08439.webp','Jane Amorioit after her heart surgery','health',1,23,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu003i7d8nko7q8vvj','/img/dsc08440.webp','','families',0,205,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu003j7d8nxosqi8cr','/img/dsc08445.webp','','families',0,206,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu003k7d8n5vqslyyt','/img/dsc08450.webp','Kirabo Keith, home after heart surgery','health',1,22,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu003l7d8neudp74rr','/img/dsc08451.webp','','families',0,208,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu003m7d8ng9ur5d6l','/img/dsc08455.webp','','families',0,209,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu003n7d8ngsnj9phb','/img/dsc08457.webp','','families',0,210,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu003o7d8ny4ch9p1t','/img/dsc08488.webp','','partners',0,211,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu003p7d8n1dncprgy','/img/dsc08489.webp','','partners',0,212,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu003q7d8n9n071rqs','/img/dsc08492.webp','','families',0,213,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu003r7d8nh0vuxk1e','/img/img.webp','','partners',0,214,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu003s7d8nfqiubcen','/img/img20210321144336.webp','World Down Syndrome Day 2021 with partners and children','awareness',1,12,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu003t7d8ny0zsowht','/img/img20210321153832.webp','Awareness raising on World Down Syndrome Day, 21 March','awareness',0,216,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu003u7d8nh17chk19','/img/img20220525153959.webp','A lasting impact: building dreams together','partners',0,217,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu003v7d8nyw2brb8y','/img/screenshot-2025-05-27-162926.webp','','families',0,218,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu003w7d8nmozna6ry','/img/whatsapp-image-2023-11-30-at-20-34-38.webp','','health',0,219,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu003x7d8n3hvkrk8l','/img/whatsapp-image-2025-05-27-at-16-28-09.webp','','partners',0,220,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu003y7d8n3kxldoxy','/img/whatsapp-image-2025-05-27-at-16-28-17.webp','','partners',0,221,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu003z7d8nvqd0pu2h','/img/whatsapp-image-2025-05-27-at-16-28-18.webp','','partners',0,222,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu00407d8n047muq2d','/img/whatsapp-image-2025-05-27-at-16-28-19.webp','','awareness',0,223,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu00417d8nof0xhp9c','/img/whatsapp-image-2025-05-27-at-16-40-10.webp','','families',0,224,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu00427d8nxgyqla7u','/img/whatsapp-image-2025-05-27-at-16-44-48.webp','','awareness',0,225,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu00437d8nkxfdg489','/img/d7.webp','A mother and her daughter at a parents’ support meeting','families',1,2,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu00447d8n1379h3xs','/img/dosfubg1.webp','An awareness walk through town','awareness',1,24,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu00457d8n3n606pdu','/img/ds1.webp','Gulu Down syndrome support group','families',0,228,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu00467d8n6h33qmnu','/img/ds10.webp','Receiving food donations','families',0,229,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu00477d8nzbmb397q','/img/ds11.webp','Jane Amorioit after successful heart surgery in Barcelona, sponsored by Chain of Hope','health',0,230,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu00487d8ngmicktyq','/img/ds12.webp','Kirabo Keith after successful heart surgery in Barcelona','health',0,231,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu00497d8n1p64xype','/img/ds13.webp','','awareness',0,232,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu004a7d8nptf1l768','/img/ds2.webp','Gulu Down syndrome support group','families',0,233,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu004b7d8nagemg1io','/img/ds3.webp','Kampala Down Syndrome Families Association','families',0,234,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu004c7d8npwqx2jpi','/img/ds4.webp','Awareness raising on World Down Syndrome Day, 21 March','awareness',0,235,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu004d7d8nds5n09fq','/img/ds5.webp','Peggy Devine, president of Uganda Spirit USA, meets the founder members in 2009','partners',0,236,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu004e7d8necraj2f3','/img/ds6.webp','Income generation projects that support affected families','families',0,237,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu004f7d8nynvme2em','/img/ds7.webp','Crafts made by the women','families',0,238,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu004g7d8nuau64dbv','/img/ds8.webp','Woven bags made by mothers in the skills programme','families',1,21,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu004h7d8no89zcikh','/img/ds9.webp','A hive from the family bee keeping project','families',1,8,'2026-12-14 21:08:43.974');
INSERT INTO `Photo` VALUES ('cmxnrlyyu004i7d8njfctr9ka','/img/rowan.webp','','families',0,241,'2026-12-14 21:08:43.974');
/*!40000 ALTER TABLE `Photo` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `Post`
--

LOCK TABLES `Post` WRITE;
/*!40000 ALTER TABLE `Post` DISABLE KEYS */;
INSERT INTO `Post` VALUES ('cmxnrlyyr000k7d8nags9x89i','welcome-to-our-new-website','Welcome to our new website','Find our programmes, stories, events and photos in one place, and reach us more easily.','We have rebuilt our website so families, partners and friends can find what they need quickly.\n\nYou can read about our six programmes, follow stories from our families, see dates for the calendar and browse photos from more than a decade of work. Messages sent through the site now reach the team directly.','[\"/img/dsc01120.webp\",\"/img/dsc01572.webp\",\"/img/ds8.webp\",\"/img/dsc01663.webp\"]','/img/dsc01120.webp','2026-12-14 21:08:43.971',1,'2026-12-14 21:09:53.798');
/*!40000 ALTER TABLE `Post` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `Programme`
--

LOCK TABLES `Programme` WRITE;
/*!40000 ALTER TABLE `Programme` DISABLE KEYS */;
INSERT INTO `Programme` VALUES ('cmxnrlyyk00057d8n1reh0xg3','health','Specialised health care','Check-ups, referrals and heart surgery through partners such as Chain of Hope.','Compassionate health care is a basic right. Many children with Down syndrome are born with heart conditions and need specialist care that families cannot reach on their own.\n\nOur team lobbies for specialised medical services and links families to them, from routine check-ups to life-changing treatment. With partners such as Chain of Hope, children like Kirabo Keith and Jane Amorioit have had successful heart surgery in Barcelona.','[\"/img/dsc01663.webp\",\"/img/dsc01639.webp\",\"/img/dsc08182.webp\",\"/img/ds12.webp\",\"/img/ds11.webp\",\"/img/dsc01610.webp\",\"/img/dsc01650.webp\"]','/img/dsc01663.webp','coral',0,1,'2026-12-14 21:09:53.788');
INSERT INTO `Programme` VALUES ('cmxnrlyyk00067d8nmz1d9s7m','education','Inclusive education','Schools that welcome our children, and parents who can teach at home.','We believe education changes lives. We push for inclusive schooling and support personalised learning so each child can reach their full potential.\n\nBy breaking down barriers in the classroom, we help children grow in independence and gain the skills they need for a full life.','[\"/img/dsc08103.webp\",\"/img/dsc08100.webp\",\"/img/d7.webp\",\"/img/dsc07439.webp\",\"/img/dsc05571.webp\",\"/img/dsc01582.webp\"]','/img/dsc08100.webp','sky',1,1,'2026-12-14 21:09:53.789');
INSERT INTO `Programme` VALUES ('cmxnrlyyk00077d8ngf2eoajj','awareness','Community awareness','Walks, campaigns and a whole month each October across Uganda.','Raising awareness is at the heart of our work. Through campaigns, walks and the yearly World Down Syndrome Day celebration, we promote understanding, acceptance and inclusion.\n\nEvery October we travel to different parts of Uganda to bring the message about Down syndrome to more communities.','[\"/img/dosfubg1.webp\",\"/img/dsc01120.webp\",\"/img/dsc04341.webp\",\"/img/dsc00999.webp\",\"/img/dsc01093.webp\",\"/img/children-with-down-syndrome-and-parents-prepare-for-mt-elgon.webp\",\"/img/img20210321153832.webp\"]','/img/dosfubg1.webp','mint',2,1,'2026-12-14 21:09:53.790');
INSERT INTO `Programme` VALUES ('cmxnrlyyk00087d8n4nrw305t','advocacy','Lobbying and advocacy','A founding member of the Africa Down Syndrome Network, speaking up for rights.','We work with government, health institutions and disability networks so that policies and services include people with Down syndrome.\n\nDoSFU is a founding member of the Africa Down Syndrome Network and works alongside partners across Africa and the world.','[\"/img/dsc04335.webp\",\"/img/ds5.webp\",\"/img/img20220525153959.webp\",\"/img/dsc08315.webp\",\"/img/img20210321144336.webp\",\"/img/celebrations-to-mark-21st-march-world-down-syndroe-day-2018.webp\"]','/img/dsc08488.webp','sun',3,1,'2026-12-14 21:09:53.791');
INSERT INTO `Programme` VALUES ('cmxnrlyyk00097d8njglp6811','skills','Skills and income for families','Crafts, bee keeping and small projects so families can earn a living.','Families affected by Down syndrome often struggle to make ends meet. We train parents, especially mothers, in income-generating skills.\n\nWomen make and sell crafts, and families run projects such as bee keeping, so that they can provide their daily bread.','[\"/img/ds8.webp\",\"/img/ds7.webp\",\"/img/dsc01067.webp\",\"/img/ds6.webp\",\"/img/ds9.webp\",\"/img/ds10.webp\",\"/img/ds3.webp\"]','/img/ds8.webp','pink',4,1,'2026-12-14 21:09:53.792');
INSERT INTO `Programme` VALUES ('cmxnrlyyk000a7d8nu7pshrr8','sports','Inclusive sports and fun','Football, music, art and dance, because every child has the right to play.','We believe every child has the right to take part in sport. Our talent expo and football days give children the chance to compete, perform and win medals.\n\nFun and laughter are a basic part of every child’s life, so we organise outings, music, art and dance throughout the year.','[\"/img/dsc01531.webp\",\"/img/dsc01572.webp\",\"/img/dsc01544.webp\",\"/img/dsc01498.webp\",\"/img/dsc01491.webp\",\"/img/dsc06225.webp\",\"/img/dsc01562.webp\",\"/img/dsc01560.webp\"]','/img/dsc01562.webp','tang',5,1,'2026-12-14 21:09:53.792');
/*!40000 ALTER TABLE `Programme` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `Setting`
--

LOCK TABLES `Setting` WRITE;
/*!40000 ALTER TABLE `Setting` DISABLE KEYS */;
INSERT INTO `Setting` VALUES ('footer','{\"columns\":[{\"title\":\"About us\",\"links\":[{\"label\":\"Our story\",\"href\":\"/about\"},{\"label\":\"Mission and vision\",\"href\":\"/about#mission\"},{\"label\":\"Team\",\"href\":\"/team\"},{\"label\":\"Partners\",\"href\":\"/partners\"}]},{\"title\":\"Our work\",\"links\":[{\"label\":\"Programmes\",\"href\":\"/what-we-do\"},{\"label\":\"Stories\",\"href\":\"/stories\"},{\"label\":\"Events\",\"href\":\"/events\"},{\"label\":\"News\",\"href\":\"/news\"},{\"label\":\"Gallery\",\"href\":\"/gallery\"}]},{\"title\":\"Get involved\",\"links\":[{\"label\":\"Donate\",\"href\":\"/donate\"},{\"label\":\"Volunteer\",\"href\":\"/get-involved#volunteer\"},{\"label\":\"Partner with us\",\"href\":\"/get-involved#partner\"},{\"label\":\"Contact\",\"href\":\"/contact\"}]}],\"newsletterTitle\":\"Get our news by email\",\"copyright\":\"Down Syndrome Foundation Uganda\"}','2026-12-14 21:08:43.958');
INSERT INTO `Setting` VALUES ('nav','[{\"label\":\"About us\",\"href\":\"/about\",\"feature\":{\"image\":\"/img/dsc01582.webp\",\"title\":\"Beside Uganda’s families since 2005\",\"text\":\"Our story, our mission and the people behind the work.\",\"href\":\"/about\"},\"children\":[{\"label\":\"Our story\",\"href\":\"/about\",\"text\":\"How we started and what drives us\"},{\"label\":\"Mission and vision\",\"href\":\"/about#mission\",\"text\":\"What we work towards\"},{\"label\":\"Our journey\",\"href\":\"/about#journey\",\"text\":\"Milestones since 2005\"},{\"label\":\"Team\",\"href\":\"/team\",\"text\":\"The people behind the work\"},{\"label\":\"Partners\",\"href\":\"/partners\",\"text\":\"Who stands with us\"}]},{\"label\":\"What we do\",\"href\":\"/what-we-do\",\"feature\":{\"image\":\"/img/dsc01572.webp\",\"title\":\"Six programmes, one community\",\"text\":\"Health, school, awareness, advocacy, skills and sport.\",\"href\":\"/what-we-do\"},\"children\":[{\"label\":\"Specialised health care\",\"href\":\"/what-we-do/health\",\"text\":\"Check-ups, referrals and heart surgery through partners such as Chain of Hope.\"},{\"label\":\"Inclusive education\",\"href\":\"/what-we-do/education\",\"text\":\"Schools that welcome our children, and parents who can teach at home.\"},{\"label\":\"Community awareness\",\"href\":\"/what-we-do/awareness\",\"text\":\"Walks, campaigns and a whole month each October across Uganda.\"},{\"label\":\"Lobbying and advocacy\",\"href\":\"/what-we-do/advocacy\",\"text\":\"A founding member of the Africa Down Syndrome Network, speaking up for rights.\"},{\"label\":\"Skills and income for families\",\"href\":\"/what-we-do/skills\",\"text\":\"Crafts, bee keeping and small projects so families can earn a living.\"},{\"label\":\"Inclusive sports and fun\",\"href\":\"/what-we-do/sports\",\"text\":\"Football, music, art and dance, because every child has the right to play.\"}]},{\"label\":\"Stories\",\"href\":\"/stories\"},{\"label\":\"News and events\",\"href\":\"/events\",\"children\":[{\"label\":\"Events\",\"href\":\"/events\",\"text\":\"Dates for the calendar\"},{\"label\":\"News\",\"href\":\"/news\",\"text\":\"Updates from the foundation\"}]},{\"label\":\"Gallery\",\"href\":\"/gallery\"},{\"label\":\"Get involved\",\"href\":\"/get-involved\",\"children\":[{\"label\":\"Donate\",\"href\":\"/donate\",\"text\":\"Fund care, school and skills\"},{\"label\":\"Volunteer\",\"href\":\"/get-involved#volunteer\",\"text\":\"Give your time and skills\"},{\"label\":\"Partner with us\",\"href\":\"/get-involved#partner\",\"text\":\"Work with us as an organisation\"},{\"label\":\"Contact\",\"href\":\"/contact\",\"text\":\"Call, WhatsApp or write\"}]}]','2026-12-14 21:08:43.953');
/*!40000 ALTER TABLE `Setting` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `Stat`
--

LOCK TABLES `Stat` WRITE;
/*!40000 ALTER TABLE `Stat` DISABLE KEYS */;
INSERT INTO `Stat` VALUES ('cmxnrlyz400587d8nl770157y','2005','','The year our work with families began','sun',0);
INSERT INTO `Stat` VALUES ('cmxnrlyz400597d8nt4vy01g9','20','+','Years of World Down Syndrome Day in Kampala','sky',1);
INSERT INTO `Stat` VALUES ('cmxnrlyz4005a7d8n317f02yx','6','','Programmes for children and families','mint',2);
INSERT INTO `Stat` VALUES ('cmxnrlyz4005b7d8nzrwm7tzq','13','','Partners in Uganda and worldwide','pink',3);
/*!40000 ALTER TABLE `Stat` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `Story`
--

LOCK TABLES `Story` WRITE;
/*!40000 ALTER TABLE `Story` DISABLE KEYS */;
INSERT INTO `Story` VALUES ('cmxnrlyym000b7d8n0brwdxoc','kirabo-is-home','Kirabo is home and running','Health','Kirabo Keith was born with a heart condition. After surgery in Barcelona he is back home in Kampala, full of energy.','Kirabo Keith was born with a heart condition, like many children with Down syndrome. Surgery of that kind was out of reach for his family.\r\n\r\nThrough our health programme and our partners at Chain of Hope, Kirabo travelled to Barcelona for an operation. Today he is back home in Kampala, standing tall, smiling and full of energy.\r\n\r\nEvery check-up we fund helps us find the next child who needs the same chance.','[\"/img/dsc01639.webp\",\"/img/dsc01663.webp\",\"/img/dsc08182.webp\"]','/img/dsc08450.webp','sun',0,1,'2026-12-14 21:08:43.966','2026-12-14 21:09:53.793');
INSERT INTO `Story` VALUES ('cmxnrlyym000c7d8n2b88tn8y','jane-waves-hello','Jane waves hello','Health','Jane Amorioit had heart surgery sponsored by Chain of Hope. Today she waves at every visitor.','Jane Amorioit was also born with a heart condition. Her surgery in Barcelona was sponsored by Chain of Hope, one of our long-standing partners.\n\nShe came home strong, and she greets visitors with a wave and a smile.','[\"/img/dsc01610.webp\",\"/img/dsc01619.webp\",\"/img/dsc01650.webp\"]','/img/dsc08439.webp','sky',1,1,'2026-12-14 21:08:43.966','2026-12-14 21:09:53.793');
INSERT INTO `Story` VALUES ('cmxnrlyym000d7d8njslfjfs6','climbing-mount-elgon','Climbing Mount Elgon','Awareness','Children with Down syndrome and their parents set out together for Mount Elgon to show what they can do.','In 2018 children with Down syndrome and their parents prepared to climb Mount Elgon in eastern Uganda.\n\nThe climb was about awareness: showing communities along the way that children with Down syndrome belong outdoors, in the world, doing hard and joyful things.','[\"/img/dosfubg1.webp\",\"/img/dsc00999.webp\",\"/img/ds4.webp\"]','/img/children-with-down-syndrome-and-parents-prepare-for-mt-elgon.webp','mint',2,1,'2026-12-14 21:08:43.966','2026-12-14 21:09:53.795');
INSERT INTO `Story` VALUES ('cmxnrlyym000e7d8nognqtd4h','bags-that-pay-school-fees','Bags that pay school fees','Families','Mothers in our skills programme weave bags and sell them, earning money for food and school.','Families affected by Down syndrome often struggle to make ends meet, and many mothers cannot take regular jobs.\n\nIn our skills programme women make and sell crafts such as woven bags and beaded jewellery, and families run projects such as bee keeping, so that they can provide their daily bread.','[\"/img/ds7.webp\",\"/img/dsc01067.webp\",\"/img/ds6.webp\",\"/img/ds9.webp\"]','/img/ds8.webp','pink',3,1,'2026-12-14 21:08:43.966','2026-12-14 21:09:53.795');
INSERT INTO `Story` VALUES ('cmxnrlyym000f7d8nofp8mzch','a-medal-for-every-player','A medal for every player','Sport','At the inclusive football day boys and girls with Down syndrome played, scored and were cheered by a crowd.','We believe every child has the right to take part in sport. At our football days and talent expo children compete, perform and win medals.\n\nFun and laughter are a basic part of every child’s life, so we organise outings, music, art and dance throughout the year.','[\"/img/dsc01572.webp\",\"/img/dsc01531.webp\",\"/img/dsc01544.webp\",\"/img/dsc01560.webp\",\"/img/dsc01540.webp\"]','/img/dsc01562.webp','tang',4,1,'2026-12-14 21:08:43.966','2026-12-14 21:09:53.796');
INSERT INTO `Story` VALUES ('cmxnrlyym000g7d8n434jh1lw','free-treatment-week','A week of free treatment','Health','Around 21 March we promote free treatment days. Champions like this one help spread the word.','Around World Down Syndrome Day we promote free treatment for children with Down syndrome, with dates such as 18 to 22 March.\n\nDown syndrome champions carry the message to their neighbours, so that more families bring their children for care.','[\"/img/dsc01663.webp\",\"/img/dsc01650.webp\",\"/img/dsc01639.webp\",\"/img/dsc01610.webp\"]','/img/dsc08182.webp','coral',5,1,'2026-12-14 21:08:43.966','2026-12-14 21:09:53.794');
/*!40000 ALTER TABLE `Story` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `TeamMember`
--

LOCK TABLES `TeamMember` WRITE;
/*!40000 ALTER TABLE `TeamMember` DISABLE KEYS */;
INSERT INTO `TeamMember` VALUES ('cmxnrlyyz004j7d8njlv5rdbn','thelma','Dr. Thelma Awori','Patron','','/img/thelma.webp','sun',1,0,1);
INSERT INTO `TeamMember` VALUES ('cmxnrlyyz004k7d8ng2xi7sjj','michael','Michael Okiro Emadit','Country Director','','/img/michael.webp','pink',1,1,1);
INSERT INTO `TeamMember` VALUES ('cmxnrlyyz004l7d8noc4eu1yz','james','James Oniaun','Director of Programmes','','/img/james.webp','tang',1,2,1);
INSERT INTO `TeamMember` VALUES ('cmxnrlyyz004m7d8n9smx7gs3','rosina','Rosina Dowlen','Executive Officer','','/img/rosina.webp','coral',0,3,1);
INSERT INTO `TeamMember` VALUES ('cmxnrlyyz004n7d8nda47dpb7','joyce','Sr. Joyce Achom','Health Coordinator','','/img/joyce.webp','sky',1,4,1);
INSERT INTO `TeamMember` VALUES ('cmxnrlyyz004o7d8noo2ccpzy','peter','Byamugisha Peter','ICT','','/img/peter.webp','mint',0,5,1);
INSERT INTO `TeamMember` VALUES ('cmxnrlyyz004p7d8n9lo9ixwd','emmanuel','Emmanuel Erongu','Volunteer','','/img/emmanuel.webp','sun',0,6,1);
/*!40000 ALTER TABLE `TeamMember` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping data for table `_prisma_migrations`
--

LOCK TABLES `_prisma_migrations` WRITE;
/*!40000 ALTER TABLE `_prisma_migrations` DISABLE KEYS */;
INSERT INTO `_prisma_migrations` VALUES ('b04b5ea4-63f9-4d87-803d-5a7463632713','1d2739c3563a24895414b0c395655c022533dfb6a414f006b5f6f30b3cf7f530','2026-12-14 21:08:43.595','0001_init',NULL,NULL,'2026-12-14 21:08:43.553',1);
/*!40000 ALTER TABLE `_prisma_migrations` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-12-14 21:10:52
