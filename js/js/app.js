// ==========================================
// E-HONOUR ROLL
// ==========================================

// ---------- PAGES ----------

const page1 = document.getElementById("page1");
const page2 = document.getElementById("page2");
const page3 = document.getElementById("page3");

// ---------- BUTTONS ----------

const menuButtons = document.querySelectorAll(".menu-btn");

const backHome = document.getElementById("backHome");
const backClasses = document.getElementById("backClasses");


// ---------- TITLES ----------

const yearTitle = document.getElementById("yearTitle");
const classTitle = document.getElementById("classTitle");

// ---------- CONTAINERS ----------

const classGrid = document.getElementById("classGrid");
const awardContainer = document.getElementById("awardContainer");

// ==========================================
// CLASS DATA
// ==========================================

const classes = {

    "Toddlers World":[
        "Coral",
        "Pearl",
        "Quartz",
        "Topaz"
    ],

    "Reception":[
        "Agate",
        "Chalcedony",
        "Diamond",
        "Onyx"
    ],

    "Nursery":[
        "Amber",
        "Jasper",
        "Ruby",
        "Sunstone"
    ],

    "Kindergarten":[
        "Jewel",
        "Jade",
        "Moonstone",
        "Spinel"
    ],

    "Year 2":[
        "Opal",
        "Zircon",
        "Crystal",
        "Garnet"
    ],

    "Year 3":[
        "Gold",
        "Peridot",
        "Turquoise",
        "Ivory"
    ],

    "Year 4":[
        "Emerald",
        "Fluorite",
        "Carnelian",
        "Amethyst"
    ],

    "Year 5":[
        "Larimar",
        "Sapphire",
        "Spectrolite",
        "Tourmaline"
    ],

    "Year 6":[
        "Beryl",
        "Citrine",
        "Achroite"
    ]

};

// ==========================================
// YEARS WITH ACADEMIC HONOURS
// ==========================================

const academicYears = [
    "Year 2",
    "Year 3",
    "Year 4",
    "Year 5",
    "Year 6"
];

// ==========================================
// HONOUR ROLL DATA
// ==========================================

const honourRoll = {

    "Toddlers World": {

        "Coral": [

            {
                award: "Friendly Helper Hero",
                student: "UWAIFO ADRIEL"
            },

            {
                award: "Friendly Helper Heroine",
                student: "EROMONENE EJEMENIDARE JULIA"
            },

            {
                award: "Shape Expert Award",
                student: "JIMFRED-OBAIDIKU OHIREMEN MICAH"
            },

            {
                award: "Kind Heart Award (M)",
                student: "OMOROGIEVA DANIEL OSAZUWA"
            },

            {
                award: "Kind Heart Award (F)",
                student: "DESTINY OMOEGBHA EVANNA"
            },

            {
                award: "Cutest Giggle Champion",
                student: "BRIGHT IMADE ALORA"
            },

            {
                award: "Smart Cookie Award (M)",
                student: "CHIKEZIE KENDRICK KOBICHIMDI"
            },

            {
                award: "Smart Cookie Award (F)",
                student: "ESEWI ABIEYUWA NICOLE"
            },

            {
                award: "Sound Explorer Award (M)",
                student: "OZAH LEONEL EHIZOJIE"
            },

            {
                award: "Sound Explorer Award (F)",
                student: "IHENSEKHIEN ESOSA ANIYAH"
            },

            {
                award: "Number Ace Prince",
                student: "ERIYO WEALTH OSAYUWAMEN"
            },

            {
                award: "Number Ace Princess",
                student: "IMASUEN ABIEYUWA PRUDENCE"
            },

            {
                award: "Growing Strong Award (M)",
                student: "OYAKHILOME OSELUONAIME FREDERICK-PRINCE"
            },

            {
                award: "Growing Strong Award (F)",
                student: "MDONDO ITINADOO HAZEL"
            },

            {
                award: "Montessori Clean-up Champion (M)",
                student: "OYAKHILOME OSELUONAIME FREDERICK-PRINCE"
            },

            {
                award: "Montessori Clean-up Champion (F)",
                student: "EROMONENE EJEMENIDARE JULIA"
            },

            {
                award: "Sparkle Star Award",
                student: "CHIKEZIE KENDRICK KOBICHIMDI"
            },

            {
                award: "Colour Champion",
                student: "OMOROGIEVA DANIEL OSAZUWA"
            }

        ],

    

        "Pearl": [

            {
                award: "Friendly Helper Hero",
                student: "OISAMAYA OISAKHOJE NATHAN"
            },

        {
            award: "Friendly Helper Heroine",
            student: "CHUKWUMAH KIMBERLY ISIOMA"
        },

        {
            award: "Shape Expert Award",
            student: "OHIREMEN MICAH"
        },

        {
            award: "Kind Heart Award (Male)",
            student: "OSAZUWA OBI CHIEDU SAMUEL"
        },

        {
            award: "Kind Heart Award (Female)",
            student: "EVANNA OSARO EMERY IREDIA"
        },

        {
            award: "Cutest Giggle Champion",
            student: "RICHARD JAYCE UFOMA"
        },

        {
            award: "Smart Cookie Award (Male)",
            student: "KENDRICK KOBICHIMDI UGBOR TOBECHUKWU"
        },

        {
            award: "Smart Cookie Award (Female)",
            student: "ABIEYUWA NICOLE"
        },

        {
            award: "Sound Explorer Award (Male)",
            student: "LEONEL EHIZOJIE"
        },

        {
            award: "Sound Explorer Award (Female)",
            student: "IVIE ARMANI"
        },

        {
            award: "Number Ace Prince",
            student: "OISAMAYA OISAKHOJE NATHAN"
        },

        {
            award: "Number Ace Princess",
            student: "SINEMABASI NSIKAK UDO"
        },

        {
            award: "Growing Strong Award (Male)",
            student: "EXCEL UWAIFO"
        },

        {
            award: "Growing Strong Award (Female)",
            student: "OSARO EMERY IREDIA"
        },

        {
            award: "Montessori Clean-up Champion (Male)",
            student: "ELVIS BRYAN OSASERE"
        },

        {
            award: "Montessori Clean-up Champion (Female)",
            student: "ZANA ELOGHOSA"
        },

        {
            award: "Sparkle Star Award",
            student: "UGBOR TOBECHUKWU NATHAN"
        },

        {
            award: "Colour Champion",
            student: "AIGBOGUN ZANE EHIREMEN"
        }

    ],

    "Quartz": [

        {
            award: "Friendly Helper Hero",
            student: "AKHILOMHEN AKHERE PAXTON"
        },

        {
            award: "Friendly Helper Heroine",
            student: "WILLIAMS EFUE CARINA"
        },

        {
            award: "Shape Expert Award",
            student: "JORDAN LUMA"
        },

        {
            award: "Kind Heart Award (Male)",
            student: "AKHILOMHEN AKHERE PAXTON"
        },

        {
            award: "Kind Heart Award (Female)",
            student: "OMORUYI OZEMWONGIE ALISA"
        },

        {
            award: "Cutest Giggle Champion",
            student: "AGHEDO EKATA EBOSETALE DAMIAN"
        },

        {
            award: "Smart Cookie Award (Male)",
            student: "NIXON OSASERE"
        },

        {
            award: "Smart Cookie Award (Female)",
            student: "EDIAGBONYA MIKAYLA ELOGHOSA"
        },

        {
            award: "Sound Explorer Award (Male)",
            student: "OGHOGHO NOAH"
        },

        {
            award: "Sound Explorer Award (Female)",
            student: "EDIAGBONYA MIKAYLA ELOGHOSA"
        },

        {
            award: "Number Ace Prince",
            student: "ONUORAH CHUKWUEBUKA JOSIAH"
        },

        {
            award: "Number Ace Princess",
            student: "UHUNMWUAGHO AIZENOSA"
        },

        {
            award: "Growing Strong Award (Male)",
            student: "AIWANFO ALLEN OSASENAGA"
        },

        {
            award: "Growing Strong Award (Female)",
            student: "UYI AISOSA IVA"
        },

        {
            award: "Montessori Clean-up Champion (Male)",
            student: "LUMA JORDAN"
        },

        {
            award: "Montessori Clean-up Champion (Female)",
            student: "UHUNMWUAGHO AIZENOSA"
        },

        {
            award: "Sparkle Star Award",
            student: "OGHOGHO NOAH"
        },

        {
            award: "Colour Champion",
            student: "ONUORAH CHUKWUEBUKA JOSIAH"
        }

    ],

        "Topaz": [

        {
            award: "Friendly Helper Hero",
            student: "ARIEMETA EFEMENA BRYAN"
        },

        {
            award: "Friendly Helper Heroine",
            student: "ALLENAOTOR ZARA EFEOMO"
        },

        {
            award: "Shape Expert Award",
            student: "NIGEL UYINMHIN OSAYANGBON"
        },

        {
            award: "Kind Heart Award (Male)",
            student: "AVIOMOH JAYSON AYODELE"
        },

        {
            award: "Kind Heart Award (Female)",
            student: "OMORUYI OZEMWONGIE ALISA"
        },

        {
            award: "Cutest Giggle Champion",
            student: "OJEKERE TREASURE AMIEGHOGHO"
        },

        {
            award: "Smart Cookie Award (Male)",
            student: "ARIEMETA EFEMENA BRYAN"
        },

        {
            award: "Smart Cookie Award (Female)",
            student: "OSEMHEN EHINOMEN AMEERAH"
        },

        {
            award: "Sound Explorer Award (Male)",
            student: "DIBIE KIKACHUKWU NATHAN"
        },

        {
            award: "Sound Explorer Award (Female)",
            student: "OBASEKI AIZEYOSABOR ANNABELLA"
        },

        {
            award: "Number Ace Prince",
            student: "ADEWALE BRYAN AYOMIDE"
        },

        {
            award: "Number Ace Princess",
            student: "OSEMHEN EHINOMEN AMEERAH"
        },

        {
            award: "Growing Strong Award (Male)",
            student: "ILOBA CHIDERA DANIEL"
        },

        {
            award: "Growing Strong Award (Female)",
            student: "OJEKERE AMIEGHOGHO TREASURE"
        },

        {
            award: "Montessori Clean-up Champion (Male)",
            student: "AKPASUBI OMOEHI MEGHAN"
        },

        {
            award: "Montessori Clean-up Champion (Female)",
            student: "OSATOHANMWEN OSAHENRU EDMUND"
        },

        {
            award: "Sparkle Star Award",
            student: "AKPASUBI OMOEHI MEGHAN"
        },

        {
            award: "Colour Champion",
            student: "SIAKA PRAISE OJONUGWA"
        }

    ],
},

"Reception":{
    "Agate": [

        {
            award: "Astounding Attitude",
            student: "LIYOLATHA IBANIYE DATONJO FAVOUR"
        },

        {
            award: "Literacy King",
            student: "ODIASE EHINOMEN JESSE"
        },

        {
            award: "Literacy Queen",
            student: "IBANIYE DATONJO FAVOUR"
        },

        {
            award: "Numeracy King",
            student: "OSEMHEN IVAN EROMOSELE"
        },

        {
            award: "Numeracy Queen",
            student: "OKEKE ELIANA ZIRACHUKWU"
        },

        {
            award: "Happy Helper",
            student: "OKEKE ELIANA ZIRACHUKWU"
        },

        {
            award: "Perfect Attendance Pupil",
            student: "OMOKHA SIOBHAN"
        },

        {
            award: "Super Reader",
            student: "EGHAREVBA ALVIN OSAWESE"
        },

        {
            award: "Kindness King",
            student: "OSARENTIN RICHIE AMADINAIYANGBON"
        },

        {
            award: "Kindness Queen",
            student: "AHANNO BETHEL IGUOSADIA"
        },

        {
            award: "Sunbeam",
            student: "IDELEGBAGBON JANAE ABIEYUWA OSIKPEMI"
        },

        {
            award: "Handwriting",
            student: "ADEWUNMI ADEOLA ADEYANJU ERICH"
        },

        {
            award: "Neatest Pupil",
            student: "IRABOR OSAYUWAMEN RUBY"
        },

        {
            award: "Growing Strong",
            student: "KENNETH-AKOUDO JASMINE AYOMIDE"
        },

        {
            award: "Star Award",
            student: "OSEMHEN IVAN EROMOSELE"
        },

        {
            award: "Montessori Cultural Explorer Award",
            student: "AHANNO BETHEL IGUOSADIA"
        }

    ],

        "Chalcedony": [

        {
            award: "Astounding Attitude",
            student: "IKONAGBON EGHOSA"
        },

        {
            award: "Literacy King",
            student: "NZUBECHUKWU JAYDEN KAMSIYOCHUKWU"
        },

        {
            award: "Literacy Queen",
            student: "OSAGIE IWINOSA"
        },

        {
            award: "Numeracy King",
            student: "ONUORA CHIDUBEM ZANE"
        },

        {
            award: "Numeracy Queen",
            student: "EWUARE PRINCESS IRIAGBONSE"
        },

        {
            award: "Happy Helper",
            student: "NZUBECHUKWU JAYDEN KAMSIYOCHUKWU"
        },

        {
            award: "Perfect Attendance Pupil",
            student: "ONAH EKHORIYAYI STERLING-GREENE"
        },

        {
            award: "Super Reader",
            student: "CHUKWUEMEKE JANICE"
        },

        {
            award: "Kindness King",
            student: "EWUARE PRINCE AMADINAIYANGBON"
        },

        {
            award: "Kindness Queen",
            student: "UGWOKE CHIDERA"
        },

        {
            award: "Sunbeam",
            student: "KINGSLEY JEREMY"
        },

        {
            award: "Handwriting",
            student: "CHUKWUEMEKE JANICE"
        },

        {
            award: "Neatest Pupil",
            student: "JOHN-SOLOMON JANESSA"
        },

        {
            award: "Growing Strong",
            student: "OBASUYI WEALTH"
        },

        {
            award: "Star Award",
            student: "OSAIGE IWINOSA"
        },

        {
            award: "Montessori Cultural Explorer Award",
            student: "NZUBECHUKWU JAYDEN KAMSIYOCHUKWU"
        }

    ],

        "Diamond": [

        {
            award: "Astounding Attitude",
            student: "GIDEON NATHAN EHINOMEN"
        },

        {
            award: "Literacy King",
            student: "USIOMWANTA IDAHOSA JASON"
        },

        {
            award: "Literacy Queen",
            student: "EWUARE PRINCESS EVBAKHABOKUN"
        },

        {
            award: "Numeracy King",
            student: "EWUARE PRINCE ODOLIGIE"
        },

        {
            award: "Numeracy Queen",
            student: "ABOH-RICH AYEBANENGIMOTE IVY"
        },

        {
            award: "Happy Helper",
            student: "IGHAGBON ETHAN EHIZOGIE"
        },

        {
            award: "Perfect Attendance Pupil",
            student: "OBAIDIKU JIMFRED AIGBOLOGA"
        },

        {
            award: "Super Reader",
            student: "AIWANFO ALVIN OSAYAMEN"
        },

        {
            award: "Kindness King",
            student: "EFOSA GRACIOUS UWA"
        },

        {
            award: "Kindness Queen",
            student: "OSAJIELE MICHELLE OFURE"
        },

        {
            award: "Sunbeam",
            student: "EWUARE PRINCE UTOMW-ENZAKA"
        },

        {
            award: "Handwriting",
            student: "FRED ZENITA CHIKAMSO"
        },

        {
            award: "Neatest Pupil",
            student: "EGBON SAMUEL ABIEYUWA"
        },

        {
            award: "Growing Strong",
            student: "OSEMWENGIE-IGUODALA ETHAN AISEOSA"
        },

        {
            award: "Star Award",
            student: "IGUE EHINOMEN MILDRED"
        },

        {
            award: "Montessori Cultural Explorer Award",
            student: "FASEUN NATHAN WONUOLAOLUWA"
        }

    ],

        "Onyx": [

        {
            award: "Astounding Attitude",
            student: "BENYE AXEL"
        },

        {
            award: "Literacy King",
            student: "OSAYANHU NIGEL-UYINMHIN"
        },

        {
            award: "Literacy Queen",
            student: "MERAB EGHOBAMIEN"
        },

        {
            award: "Numeracy King",
            student: "GAVIN OKOJIE"
        },

        {
            award: "Numeracy Queen",
            student: "MBA DAVINA"
        },

        {
            award: "Happy Helper",
            student: "OSAYANHU NIGEL-UYINMHIN"
        },

        {
            award: "Perfect Attendance Pupil",
            student: "SOMTOCHUKWU"
        },

        {
            award: "Super Reader",
            student: "MERAB EGHOBAMIEN"
        },

        {
            award: "Kindness King",
            student: "GOODLUCK LAWANI"
        },

        {
            award: "Kindness Queen",
            student: "EBUBECHUKWU UKPAKA"
        },

        {
            award: "Sunbeam",
            student: "GAVIN OKOJIE"
        },

        {
            award: "Handwriting",
            student: "MBA DAVINA"
        },

        {
            award: "Neatest Pupil",
            student: "BENYE AXEL"
        },

        {
            award: "Growing Strong",
            student: "DARREN EHIWE"
        },

        {
            award: "Star Award",
            student: "MERAB EGHOBAMIEN"
        },

        {
            award: "Montessori Cultural Explorer Award",
            student: "MBA DAVINA"
        }

    ],
},

"Nursery":{
        "Amber": [

        {
            award: "Friendly Helper Hero",
            student: "OKOSUN HARVEY EHIREMEN"
        },

        {
            award: "Friendly Helper Heroine",
            student: "OSEGHALE MIKAYLA OFURE"
        },

        {
            award: "Shape Expert Award",
            student: "ATAGHOMAN ASHER EBOSEREMEN"
        },

        {
            award: "Kind Heart Award (M)",
            student: "EDEBILI KING-DAVID ONOSETALE"
        },

        {
            award: "Kind Heart Award (F)",
            student: "ABOLO TAMUNOIBI HADASSAH"
        },

        {
            award: "Cutest Giggle Champion",
            student: "OSUNDE ELOGHOSA ALIONA"
        },

        {
            award: "Smart Cookie Award (M)",
            student: "NJOKU MICAH EHIMWENMA"
        },

        {
            award: "Smart Cookie Award (F)",
            student: "KESENA ELIORA EVIOGHENE"
        },

        {
            award: "Sound Explorer Award (M)",
            student: "OMOREDE KINGRAW IWINOSA"
        },

        {
            award: "Sound Explorer Award (F)",
            student: "OGBEBOR NOELANI ESENOSARUMWEN"
        },

        {
            award: "Number Ace Prince",
            student: "AMAYE ORITSEJIMINEOYO NOSAKHARE"
        },

        {
            award: "Number Ace Princess",
            student: "OSAGHAE-OSAS SERENA"
        },

        {
            award: "Growing Strong Award (M)",
            student: "IBRAHIM MICAH OLAJIDE"
        },

        {
            award: "Growing Strong Award (F)",
            student: "IMASUEN PEARL IWINOSA"
        },

        {
            award: "Montessori Clean-up Champion (M)",
            student: "UYI OSAOSE IVAN"
        },

        {
            award: "Montessori Clean-up Champion (F)",
            student: "AKPATI PREVAIL CHIDINMA"
        },

        {
            award: "Sparkle Star Award",
            student: "OKOUROMI KAREN"
        },

        {
            award: "Colour Champion",
            student: "OKHUAROBO ENOCH EGHOSA"
        }

    ],

        "Jasper": [

        {
            award: "Friendly Helper Hero",
            student: "JAKPA ANIREJUOR ITSE RYAN"
        },

        {
            award: "Friendly Helper Heroine",
            student: "AIBANGBE UWAILA PEACE"
        },

        {
            award: "Shape Expert Award",
            student: "OFIEBOR NADIA CHIZARA"
        },

        {
            award: "Kind Heart Award (M)",
            student: "OMUSI ELOGHOSA ALEX"
        },

        {
            award: "Kind Heart Award (F)",
            student: "OTAGBA ANABORHI MAYA"
        },

        {
            award: "Cutest Giggle Champion",
            student: "ANAGWU CHIAGOZIEM WISDOM"
        },

        {
            award: "Smart Cookie Award (M)",
            student: "BENJAMIN OSAMWONYI MUNACHISON"
        },

        {
            award: "Smart Cookie Award (F)",
            student: "OISAMAIYE IVY OSHUWARE"
        },

        {
            award: "Sound Explorer Award (M)",
            student: "EGHOBAMIEN OSAGUONA DAVID"
        },

        {
            award: "Sound Explorer Award (F)",
            student: "ESEIGBE ALIYAH ONOSE"
        },

        {
            award: "Number Ace Prince",
            student: "GODSPOWER JUSTIN EFEMENA"
        },

        {
            award: "Number Ace Princess",
            student: "ASUELIME ELENOR ONOSETALE"
        },

        {
            award: "Growing Strong Award (M)",
            student: "OSAHON-EKHATOR OSASENAGA LIAM"
        },

        {
            award: "Growing Strong Award (F)",
            student: "IDOWU EBUNOLUWA ELVANA"
        },

        {
            award: "Montessori Clean-up Champion (M)",
            student: "MARTINS LUCIOUS"
        },

        {
            award: "Montessori Clean-up Champion (F)",
            student: "OMORODION ATIRA ODOSA"
        },

        {
            award: "Sparkle Star Award",
            student: "ANIZOR CAMILA CHISOM"
        },

        {
            award: "Colour Champion",
            student: "OGBOMO AINSLEY OMORUYI"
        }

    ],

        "Ruby": [

        {
            award: "Friendly Helper Hero",
            student: "EFOSA-AJAYI ELIYANAH"
        },

        {
            award: "Friendly Helper Heroine",
            student: "EICHIE ODIANOSE RYAN"
        },

        {
            award: "Shape Expert Award",
            student: "EGHOBAMIEN GRACE"
        },

        {
            award: "Kind Heart Award (M)",
            student: "LAWANI ALOAGBAMHE PROSPER"
        },

        {
            award: "Kind Heart Award (F)",
            student: "OGHENEFEJIRO ZURI"
        },

        {
            award: "Cutest Giggle Champion",
            student: "EICHIE ODIANOSE RYAN"
        },

        {
            award: "Smart Cookie Award (M)",
            student: "ANIGBOGU IZUCHUKWU"
        },

        {
            award: "Smart Cookie Award (F)",
            student: "OKOSOR TRINITY"
        },

        {
            award: "Sound Explorer Award (M)",
            student: "OSAMWONYI WEALTH"
        },

        {
            award: "Sound Explorer Award (F)",
            student: "DUDU TORISTEJU"
        },

        {
            award: "Number Ace Prince",
            student: "LAWANI ALOAGBAMHE PROSPER"
        },

        {
            award: "Number Ace Princess",
            student: "TERUNGWA CRYSTABEL"
        },

        {
            award: "Growing Strong Award (M)",
            student: "EZEH ELNATHAN"
        },

        {
            award: "Growing Strong Award (F)",
            student: "IYAMU ISOKEN MIRABEL"
        },

        {
            award: "Montessori Clean-up Champion (M)",
            student: "NWIZU NATHANIEL"
        },

        {
            award: "Montessori Clean-up Champion (F)",
            student: "UTOMWEN NORA"
        },

        {
            award: "Sparkle Star Award",
            student: "OKOSOR TRINITY"
        },

        {
            award: "Colour Champion",
            student: "EBEGUE DIAMOND"
        }

    ],

        "Sunstone": [

        {
            award: "Friendly Helper Hero",
            student: "CHUKUMA-ANIEMENA KAINE GIOVANNI"
        },

        {
            award: "Friendly Helper Heroine",
            student: "OSAGIE-EFE OSASOGIE MORAYO ZARA"
        },

        {
            award: "Shape Expert Award",
            student: "ATAGHOMAN ALVIN OSEZUA"
        },

        {
            award: "Kind Heart Award (M)",
            student: "RICHARD JAMIE MAMUYOVWI"
        },

        {
            award: "Kind Heart Award (F)",
            student: "OSAROBO NERIAH OSAYEMWENRE"
        },

        {
            award: "Cutest Giggle Champion",
            student: "OMOBUDE ETINOSA JESSE"
        },

        {
            award: "Smart Cookie Award (M)",
            student: "SHILOH"
        },

        {
            award: "Smart Cookie Award (F)",
            student: "OGBUGHALU SHEILA OLANNA"
        },

        {
            award: "Sound Explorer Award (M)",
            student: "ANIGBOGU IZUCHUKWU SHILOH"
        },

        {
            award: "Sound Explorer Award (F)",
            student: "OGBUGHALU SHEILA OLANNA"
        },

        {
            award: "Number Ace Prince",
            student: "TOSAN-JEMERIGBE URIEL UWAWAREN"
        },

        {
            award: "Number Ace Princess",
            student: "OSHOMAH JANICE OSHOZENOYO"
        },

        {
            award: "Growing Strong Award (M)",
            student: "HARISSON NOLAN"
        },

        {
            award: "Growing Strong Award (F)",
            student: "IGBINOBARO IMADE APRIL"
        },

        {
            award: "Montessori Clean-up Champion (M)",
            student: "AKOGUN AYOMIDE DESTINY"
        },

        {
            award: "Montessori Clean-up Champion (F)",
            student: "OSAWENMWENZE ESOSA FEODORA"
        },

        {
            award: "Sparkle Star Award",
            student: "TOSAN-JEMERIGBE URIEL UWAWAREN"
        },

        {
            award: "Colour Champion",
            student: "ESOSA OSASOGIE STEPHANIE"
        }

    ],
},

"Kindergarten":{
        "Jewel": [

    {
        award: "Astounding Attitude",
        student: "ESEIGBE RYAN OSAMUDIAMEN"
    },

    {
        award: "Literacy King",
        student: "EWUARE PRINCE IDUGBOWA"
    },

    {
        award: "Literacy Queen",
        student: "OLOKOR KAYLA JANELLE"
    },

    {
        award: "Numeracy King",
        student: "IYIEWUARE"
    },

    {
        award: "Numeracy Queen",
        student: "EHOLOR MERCY ARINYA IYAYI"
    },

    {
        award: "Happy Helper",
        student: "OMOROGIUWA KAYLA AIZENOSA"
    },

    {
        award: "Perfect Attendance Pupil",
        student: "AIGBE PAMELA OSARIEMEN"
    },

    {
        award: "Super Reader",
        student: "EWUARE PRINCE IDUGBOWA"
    },

    {
        award: "Kindness King",
        student: "EKENEDARA MUNACHI GERALD"
    },

    {
        award: "Kindness Queen",
        student: "OLOKOR KAYLA JANELLE"
    },

    {
        award: "Sunbeam of the Class",
        student: "IDRIS KADMIEL ONUCHE-OJO"
    },

    {
        award: "Handwriting",
        student: "IME-OJEIKERE IKHIDE DAX"
    },

    {
        award: "Neatest Pupil",
        student: "OGBEBOR ETHAN"
    },

    {
        award: "Growing Strong",
        student: "OKOSUN ESELOSE HENDRIX"
    },

    {
        award: "Montessori Cultural Explorer Award",
        student: "EGBADON JAYDEN EHINOME"
    }

],

    "Jade": [

        {
            award: "Astounding Attitude",
            student: "OGBOMO AVERY OMOSEFE"
        },

        {
            award: "Literacy King",
            student: "OKOJIE CHRIS LONDIN"
        },

        {
            award: "Literacy Queen",
            student: "LEWIS ELISE IFAYENWAN"
        },

        {
            award: "Numeracy King",
            student: "IMASUEN PURITY OSAWESE"
        },

        {
            award: "Numeracy Queen",
            student: "AGHEDO-EKATA DAISY EHINOMEN"
        },

        {
            award: "Happy Helper",
            student: "GODIVA OSESENAGA OKOERI"
        },

        {
            award: "Perfect Attendance Pupil",
            student: "ESEIGBE RYAN OSAMUDIAMEN"
        },

        {
            award: "Super Reader",
            student: "EBEGUE DODIE EFOSE"
        },

        {
            award: "Kindness King",
            student: "ESEIGBE RYAN OSAMUDIAMEN"
        },

        {
            award: "Kindness Queen",
            student: "ANIFOWOSHE IFEOLUWA"
        },

        {
            award: "Sunbeam of the Class",
            student: "SHAWN ELOGHOSA OSAGIE"
        },

        {
            award: "Handwriting",
            student: "OMORODION ELOGHOSA HAILEY"
        },

        {
            award: "Neatest Pupil",
            student: "TRUDY UWUMAROGIE IVANNA OSAWESE"
        },

        {
            award: "Growing Strong",
            student: "OKOJIE CHRIS LONDIN"
        },

        {
            award: "Montessori Cultural Explorer Award",
            student: "OGBOMO AVERY OMOSEFE"
        }

    ],

        "Moonstone": [

        {
            award: "Star Pupil",
            student: "JOHN-SOLOMON JAYDEN ELOGHOSA"
        },

        {
            award: "Meritorious Pupil",
            student: "OKAFOR CHIMZITERE SKYLAR"
        },

        {
            award: "Commendable Pupil",
            student: "EWUARE-AIMIUWU OSAHERHUNMWEN OMOSEFE IYIEWUARE"
        },

        {
            award: "Astounding Attitude",
            student: "EVBUOMWAN JYOTI OSAWANAME"
        },

        {
            award: "Literacy King",
            student: "ASEMOTA FELIX OSAZEMEN"
        },

        {
            award: "Literacy Queen",
            student: "OKAFOR CHIMZITERE SKYLAR"
        },

        {
            award: "Numeracy King",
            student: "EWUARE-AIMIUWU OSAHERHUNMWEN OMOSEFE IYIEWUARE"
        },

        {
            award: "Numeracy Queen",
            student: "SAMEKI-AKHOR JANEL ONOSHOLEMA"
        },

        {
            award: "Happy Helper",
            student: "IBOMOR OGHENEMAIRO PRINCE JOHN"
        },

        {
            award: "Perfect Attendance Pupil",
            student: "NAWEI-JOSHUA PEREZ"
        },

        {
            award: "Super Reader",
            student: "ASEMOTA FELIX OSAZEMEN"
        },

        {
            award: "Kindness King",
            student: "IMASUEN JEDIDIAH"
        },

        {
            award: "Kindness Queen",
            student: "OBI NWAMAKA ELIANA"
        },

        {
            award: "Sunbeam of the Class",
            student: "OROBOSA PRINCE MOSES"
        },

        {
            award: "Handwriting",
            student: "SAMEKI-AKHOR JANEL ONOSHOLEMA"
        },

        {
            award: "Neatest Pupil",
            student: "YIMEYAHU TZEGULAH DESTA"
        },

        {
            award: "Growing Strong",
            student: "IDRIS KATRIEL UGBEDE-OJO"
        },

        {
            award: "Montessori Cultural Explorer Award",
            student: "OMOIKE-SUNDAY ARIEL OSELUMESE"
        }

    ],

    "Spinel": [

    {
        award: "Star Pupil",
        student: "CHIKE-LOUIS CHIMAMMA ROYALTY"
    },

    {
        award: "Meritorious Pupil",
        student: "IMASUEN PURITY OSAWESE"
    },

    {
        award: "Commendable Pupil",
        student: "OGBOMO AVERY OMOSEFE"
    },

    {
        award: "Astounding Attitude",
        student: "IRORERE FEDORA OSARUONAMEN"
    },

    {
        award: "Literacy King",
        student: "NJOKU MIRACLE CHUKWEBUKA"
    },

    {
        award: "Literacy Queen",
        student: "CHIKE-LOUIS CHIMAMMA ROYALTY"
    },

    {
        award: "Numeracy King",
        student: "SHAWN ELOGHOSA OSAGIE"
    },

    {
        award: "Numeracy Queen",
        student: "IMASUEN PURITY OSAWESE"
    },

    {
        award: "Happy Helper",
        student: "GODIVA OSESENAGA OKOERI"
    },

    {
        award: "Perfect Attendance Pupil",
        student: "ESEIGBE RYAN OSAMUDIAMEN"
    },

    {
        award: "Super Reader",
        student: "EBEGUE DODIE EFOSE"
    },

    {
        award: "Kindness King",
        student: "ESEIGBE RYAN OSAMUDIAMEN"
    },

    {
        award: "Kindness Queen",
        student: "ANIFOWOSHE IFEOLUWA"
    },

    {
        award: "Sunbeam of the Class",
        student: "SHAWN ELOGHOSA OSAGIE"
    },

    {
        award: "Handwriting",
        student: "OMORODION ELOGHOSA HAILEY"
    },

    {
        award: "Neatest Pupil",
        student: "TRUDY UWUMAROGIE IVANNA OSAWESE"
    },

    {
        award: "Growing Strong",
        student: "OKOJIE CHRIS LONDIN"
    },

    {
        award: "Montessori Cultural Explorer Award",
        student: "OGBOMO AVERY OMOSEFE"
    }

],
},

    "Year 2":{
        "Opal": [

        {
            award: "Happy Helper",
            student: "AKOGUN ZION OLUWATOBILOBA"
        },

        {
            award: "Diction Ambassador",
            student: "OKONKWO KODILINYE AZRIEL OBIEFUNA"
        },

        {
            award: "Astounding Attitude",
            student: "ALABI-MARTINS AMORA OYIME"
        },

        {
            award: "Jolly Jokester",
            student: "KESENA HADASSAH OREVAOGHENE"
        },

        {
            award: "Perfect Attendance",
            student: "ESOSA STEFAN EDOMAMWEN"
        },

        {
            award: "Kindness King",
            student: "OKONKWO KODILINYE AZRIEL OBIEFUNA"
        },

        {
            award: "Kindness Queen",
            student: "EDEBILI UDELIA EBOSETALE"
        },

        {
            award: "Perfect Handwriting",
            student: "No Name"
        },

        {
            award: "Creative Genius",
            student: "No Name"
        },

        {
            award: "Excellent Leadership",
            student: "No Name"
        },

        {
            award: "Excellent Reading Skills",
            student: "No Name"
        },

        {
            award: "Excellent Writing Skills",
            student: "No Name"
        },

        {
            award: "Outstanding in Mathematics",
            student: "No Name"
        },

        {
            award: "Outstanding in Quantitative Reasoning",
            student: "No Name"
        },

        {
            award: "Outstanding in Verbal Reasoning",
            student: "No Name"
        },

        {
            award: "Outstanding in Civic Education",
            student: "No Name"
        },

        {
            award: "Outstanding in ICT",
            student: "No Name"
        },

        {
            award: "Outstanding in National Values",
            student: "No Name"

    }
        ],


            "Crystal": [

        {
            award: "Happy Helper",
            student: "TRUSTJAH AISOISE OYAKHILOME"
        },

        {
            award: "Diction Ambassador",
            student: "TRUSTJAH AISOISE OYAKHILOME"
        },

        {
            award: "Astounding Attitude",
            student: "HEAVEN ATIVIE EHINOMEN"
        },

        {
            award: "Jolly Jokester",
            student: "PRESLEY OGBOMO OOSA"
        },

        {
            award: "Perfect Attendance",
            student: "LIGHT ROYALTY NWABUZOR CHIDI"
        },

        {
            award: "Kindness King",
            student: "PRINCE PAUL OROBOSA"
        },

        {
            award: "Kindness Queen",
            student: "DHARA OLUCHI LEWIS"
        },

        {
            award: "Perfect Handwriting",
            student: "DENCY EWEMADE EGHOSA"
        },

        {
            award: "Most Improved",
            student: "No Name"
        },

        {
            award: "English King",
            student: "No Name"
        },

        {
            award: "English Queen",
            student: "No Name"
        },

        {
            award: "Maths King",
            student: "No Name"
        },

        {
            award: "Maths Queen",
            student: "No Name"
        },

        {
            award: "Topnotch Techie",
            student: "No Name"
        },

        {
            award: "Superb Scientist (Male)",
            student: "No Name"
        },

        {
            award: "Superb Scientist (Female)",
            student: "No Name"
        },

        {
            award: "Fantastic Parent Helper",
            student: "No Name"
        },

        {
            award: "Commendable Pupil",
            student: "No Name"
        },

        {
            award: "Meritorious Pupil",
            student: "No Name"
        },

        {
            award: "Star Pupil",
            student: "No Name"
        }

    ],
            "Zircon": [

        {
            award: "Happy Helper",
            student: "EDEDUAN ESEOSA DANIELLE"
        },

        {
            award: "Diction Ambassador",
            student: "MEGBELE ORITSEMISAN CLAIRE"
        },

        {
            award: "Astounding Attitude",
            student: "JAMES-FRIDAY MIRACLE"
        },

        {
            award: "Jolly Jokester",
            student: "AIWANFO UYIOSA IVAN"
        },

        {
            award: "Perfect Attendance",
            student: "OSEYOMON OMONGIADE LARISSA"
        },

        {
            award: "Kindness King",
            student: "OSARENTI EFE SUCCESS"
        },

        {
            award: "Kindness Queen",
            student: "OSEGHALE EHINOMEN MICHELLE"
        },

        {
            award: "Perfect Handwriting",
            student: "ONAOLAPO OLUFELAMI SAMUEL"
        },

        {
            award: "Most Improved",
            student: "No Name"
        },

        {
            award: "English King",
            student: "No Name"
        },

        {
            award: "English Queen",
            student: "No Name"
        },

        {
            award: "Maths King",
            student: "No Name"
        },

        {
            award: "Maths Queen",
            student: "No Name"
        },

        {
            award: "Topnotch Techie",
            student: "No Name"
        },

        {
            award: "Superb Scientist (Male)",
            student: "No Name"
        },

        {
            award: "Superb Scientist (Female)",
            student: "No Name"
        },

        {
            award: "Meritorious Pupil",
            student: "No Name"
        },

        {
            award: "Commendable Pupil",
            student: "No Name"
        },

        {
            award: "Star Pupil",
            student: "No Name"
        }

    ],

    "Garnet": [

    {
        award: "Happy Helper",
        student: "AILENOATOR ESEOSE BERNICE"
    },

    {
        award: "Diction Ambassador",
        student: "OKODUWA JASMINE"
    },

    {
        award: "Astounding Attitude",
        student: "MICAH KENDRICK"
    },

    {
        award: "Jolly Jokester",
        student: "EHIMWENMA AMY"
    },

    {
        award: "Perfect Attendance",
        student: "JIMFRED KIM"
    },

    {
        award: "Kindness King",
        student: "NWANKWO FORTUNE"
    },

    {
        award: "Kindness Queen",
        student: "EKPES NADIA OMUWA"
    },

    {
        award: "Perfect Handwriting",
        student: "UKPES JOCHEBED MFREKE"
    },

    {
        award: "Most Improved",
        student: "No Name"
    },

    {
        award: "English King",
        student: "No Name"
    },

    {
        award: "English Queen",
        student: "No Name"
    },

    {
        award: "Maths King",
        student: "No Name"
    },

    {
        award: "Maths Queen",
        student: "No Name"
    },

    {
        award: "Topnotch Techie",
        student: "No Name"
    },

    {
        award: "Superb Scientist (Male)",
        student: "No Name"
    },

    {
        award: "Superb Scientist (Female)",
        student: "No Name"
    },

    {
        award: "Commendable Pupil",
        student: "No Name"
    },

    {
        award: "Meritorious Pupil",
        student: "No Name"
    },

    {
        award: "Star Pupil",
        student: "No Name"
    }

],
    },

    "Year 3":{

        "Gold": [

    {
        award: "Happy Helper",
        student: "EDOGIAWERIE FREIDA"
    },

    {
        award: "Diction Ambassador",
        student: "ASEMOTA ZOEY"
    },

    {
        award: "Astounding Attitude",
        student: "DORA OSINACHI OFIA"
    },

    {
        award: "Jolly Jokester",
        student: "OLUWATOBILOBA SAMUEL IBIYOMI"
    },

    {
        award: "Perfect Attendance",
        student: "ONAH MARVEL CHUKWUEMEKA"
    },

    {
        award: "Kindness King",
        student: "OSAMUYI OSAGHAE"
    },

    {
        award: "Kindness Queen",
        student: "DANIELLE AGHEDO-EKATA"
    },

    {
        award: "Perfect Handwriting",
        student: "OSAMUYI OSAGHAE"
    },

    {
        award: "Most Improved",
        student: "No Name"
    },

    {
        award: "English King",
        student: "No Name"
    },

    {
        award: "English Queen",
        student: "No Name"
    },

    {
        award: "Maths King",
        student: "No Name"
    },

    {
        award: "Maths Queen",
        student: "No Name"
    },

    {
        award: "Topnotch Techie",
        student: "No Name"
    },

    {
        award: "Superb Scientist (Male)",
        student: "No Name"
    },

    {
        award: "Superb Scientist (Female)",
        student: "No Name"
    },

    {
        award: "Fantastic Parent Helper",
        student: "MRS FAITH OMOKARO"
    },

    {
        award: "Commendable Pupil",
        student: "No Name"
    },

    {
        award: "Meritorious Pupil",
        student: "No Name"
    },

    {
        award: "Star Pupil",
        student: "No Name"
    }

],

    "Ivory": [

    {
        award: "Happy Helper",
        student: "GOLLEY ZANI"
    },

    {
        award: "Diction Ambassador",
        student: "EHOLOR KING BRYAN IYONAWAN"
    },

    {
        award: "Astounding Attitude",
        student: "IDUORIYEKEMWEN SALOME AISOSA"
    },

    {
        award: "Jolly Jokester",
        student: "EHOLOR KING BRYAN IYONAWAN"
    },

    {
        award: "Perfect Attendance",
        student: "MIKE-ATAYI IVAN OFUKOWOICHO"
    },

    {
        award: "Kindness King",
        student: "IBRAHIM ELNATHAN AYOMIDE"
    },

    {
        award: "Kindness Queen",
        student: "SAMEKI-AKHOR NAILA ONOSHOZE"
    },

    {
        award: "Perfect Handwriting",
        student: "EYO CHERISH ETIDO"
    },

    {
        award: "Most Improved",
        student: "No Name"
    },

    {
        award: "English King",
        student: "No Name"
    },

    {
        award: "English Queen",
        student: "No Name"
    },

    {
        award: "Maths King",
        student: "No Name"
    },

    {
        award: "Maths Queen",
        student: "No Name"
    },

    {
        award: "Topnotch Techie",
        student: "No Name"
    },

    {
        award: "Superb Scientist (Male)",
        student: "No Name"
    },

    {
        award: "Superb Scientist (Female)",
        student: "No Name"
    },

    {
        award: "Fantastic Parent Helper",
        student: "MRS OMORUYI OMOYEMWEN"
    },

    {
        award: "Commendable Pupil",
        student: "No Name"
    },

    {
        award: "Meritorious Pupil",
        student: "No Name"
    },

    {
        award: "Star Pupil",
        student: "No Name"
    }

],

        "Turquoise": [

    {
        award: "Happy Helper",
        student: "AKPATI CHINONYE DEBORAH"
    },

    {
        award: "Diction Ambassador",
        student: "UYI IWINOSA SAMARA"
    },

    {
        award: "Astounding Attitude",
        student: "CHUKWUEMEKE IHEOMA FLOURISH"
    },

    {
        award: "Jolly Jokester",
        student: "UWUIGBUSUN CASPER ESEOSA"
    },

    {
        award: "Perfect Attendance",
        student: "NWAOKOLO OSINACHI MATTEO"
    },

    {
        award: "Kindness King",
        student: "OZIEGBE CHRISTOPHER EROMOSELE"
    },

    {
        award: "Kindness Queen",
        student: "ONAIWU IKUOYEMWEN FLOURISH"
    },

    {
        award: "Perfect Handwriting",
        student: "OMOBUDE KENDRA IWINOSA"
    },

    {
        award: "Most Improved",
        student: "No Name"
    },

    {
        award: "English King",
        student: "No Name"
    },

    {
        award: "English Queen",
        student: "No Name"
    },

    {
        award: "Maths King",
        student: "No Name"
    },

    {
        award: "Maths Queen",
        student: "No Name"
    },

    {
        award: "Topnotch Techie",
        student: "No Name"
    },

    {
        award: "Superb Scientist (Male)",
        student: "No Name"
    },

    {
        award: "Superb Scientist (Female)",
        student: "No Name"
    },

    {
        award: "Fantastic Parent Helper",
        student: "MRS BLESSING NWAOKOLO"
    },

    {
        award: "Commendable Pupil",
        student: "No Name"
    },

    {
        award: "Meritorious Pupil",
        student: "No Name"
    },

    {
        award: "Star Pupil",
        student: "No Name"
    }

],

    "Turquoise": [

    {
        award: "Happy Helper",
        student: "AKPATI CHINONYE DEBORAH"
    },

    {
        award: "Diction Ambassador",
        student: "UYI IWINOSA SAMARA"
    },

    {
        award: "Astounding Attitude",
        student: "CHUKWUEMEKE IHEOMA FLOURISH"
    },

    {
        award: "Jolly Jokester",
        student: "UWUIGBUSUN CASPER ESEOSA"
    },

    {
        award: "Perfect Attendance",
        student: "NWAOKOLO OSINACHI MATTEO"
    },

    {
        award: "Kindness King",
        student: "OZIEGBE CHRISTOPHER EROMOSELE"
    },

    {
        award: "Kindness Queen",
        student: "ONAIWU IKUOYEMWEN FLOURISH"
    },

    {
        award: "Perfect Handwriting",
        student: "OMOBUDE KENDRA IWINOSA"
    },

    {
        award: "Most Improved",
        student: "No Name"
    },

    {
        award: "English King",
        student: "No Name"
    },

    {
        award: "English Queen",
        student: "No Name"
    },

    {
        award: "Maths King",
        student: "No Name"
    },

    {
        award: "Maths Queen",
        student: "No Name"
    },

    {
        award: "Topnotch Techie",
        student: "No Name"
    },

    {
        award: "Superb Scientist (Male)",
        student: "No Name"
    },

    {
        award: "Superb Scientist (Female)",
        student: "No Name"
    },

    {
        award: "Fantastic Parent Helper",
        student: "MRS BLESSING NWAOKOLO"
    },

    {
        award: "Commendable Pupil",
        student: "No Name"
    },

    {
        award: "Meritorious Pupil",
        student: "No Name"
    },

    {
        award: "Star Pupil",
        student: "No Name"
    }

],

        "Peridot": [

    {
        award: "Happy Helper",
        student: "ARETHA OMONUWA ESEWI"
    },

    {
        award: "Diction Ambassador",
        student: "OKOEGUALE OSEGALE LUCIOUS"
    },

    {
        award: "Astounding Attitude",
        student: "PEARL IRUOGHENE IBOMOR"
    },

    {
        award: "Jolly Jokester",
        student: "KIMBERLY CHIASOKA EZE"
    },

    {
        award: "Perfect Attendance",
        student: "JOTHAM OGEHENEYOLE AGAHRO AND JORAM OGHENEMARO AGAHRO"
    },

    {
        award: "Kindness King",
        student: "LUCIOUS-ISRAEL OSEGHALE OKOEGUALE"
    },

    {
        award: "Kindness Queen",
        student: "PEARL IRUOGHENE IBOMOR"
    },

    {
        award: "Perfect Handwriting",
        student: "OREOLUWA KENNETH COLE"
    },

    {
        award: "Most Improved",
        student: "No Name"
    },

    {
        award: "English King",
        student: "No Name"
    },

    {
        award: "English Queen",
        student: "No Name"
    },

    {
        award: "Maths King",
        student: "No Name"
    },

    {
        award: "Maths Queen",
        student: "No Name"
    },

    {
        award: "Topnotch Techie",
        student: "No Name"
    },

    {
        award: "Superb Scientist (Male)",
        student: "No Name"
    },

    {
        award: "Superb Scientist (Female)",
        student: "No Name"
    },

    {
        award: "Fantastic Parent Helper",
        student: "MRS OJO JOY"
    },

    {
        award: "Commendable Pupil",
        student: "No Name"
    },

    {
        award: "Meritorious Pupil",
        student: "No Name"
    },

    {
        award: "Star Pupil",
        student: "No Name"
    }

],
    },

    "Year 4":{
        "Emerald": [

    {
        award: "Happy Helper",
        student: "ASEMOTA JANELLE IDIA"
    },

    {
        award: "Diction Ambassador",
        student: "OKONKWO ISIDORA ARIEL ONAEDO"
    },

    {
        award: "Astounding Attitude",
        student: "WILSON OMOGIADE NATHANIEL"
    },

    {
        award: "Jolly Jokester",
        student: "ELAIHO OSARUGUE EWAENOGHOSA"
    },

    {
        award: "Perfect Attendance",
        student: "ASEMOTA IDIA JANELLE"
    },

    {
        award: "Kindness King",
        student: "WILSON OMOGIADE NATHANIEL"
    },

    {
        award: "Kindness Queen",
        student: "OKUNGOBWA ESEOSA DIAMOND"
    },

    {
        award: "Perfect Handwriting",
        student: "OKONKWO ISIDORA ARIEL ONAEDO"
    },

    {
        award: "Most Improved",
        student: "No Name"
    },

    {
        award: "English King",
        student: "No Name"
    },

    {
        award: "English Queen",
        student: "No Name"
    },

    {
        award: "Maths King",
        student: "No Name"
    },

    {
        award: "Maths Queen",
        student: "No Name"
    },

    {
        award: "Topnotch Techie",
        student: "No Name"
    },

    {
        award: "Superb Scientist (Male)",
        student: "No Name"
    },

    {
        award: "Superb Scientist (Female)",
        student: "No Name"
    },

    {
        award: "Fantastic Parent Helper",
        student: "No Name"
    },

    {
        award: "Commendable Pupil",
        student: "No Name"
    },

    {
        award: "Meritorious Pupil",
        student: "No Name"
    },

    {
        award: "Star Pupil",
        student: "No Name"
    }

],

        "Amethyst": [

    {
        award: "Happy Helper",
        student: "ONOKPASA OGHENEFIJIRO ZANNA"
    },

    {
        award: "Diction Ambassador",
        student: "KEHINDE-AKIODE TENIOLA NICOLE"
    },

    {
        award: "Astounding Attitude",
        student: "OMORUYI OSARUGUE SHAWNA"
    },

    {
        award: "Jolly Jokester",
        student: "OBUYE MICHAEL ONYEKACHUKWU"
    },

    {
        award: "Perfect Attendance",
        student: "AILLENOATOR EHINOMEN ZANNETA"
    },

    {
        award: "Kindness King",
        student: "OKUNDAYE JESSE ODUWARE"
    },

    {
        award: "Kindness Queen",
        student: "OKOTIE ORITSETSEMISAN MICHELLE"
    },

    {
        award: "Perfect Handwriting",
        student: "DAFE ALICIA ERUVWU"
    },

    {
        award: "Most Improved",
        student: "No Name"
    },

    {
        award: "English King",
        student: "No Name"
    },

    {
        award: "English Queen",
        student: "No Name"
    },

    {
        award: "Maths King",
        student: "No Name"
    },

    {
        award: "Maths Queen",
        student: "No Name"
    },

    {
        award: "Topnotch Techie",
        student: "No Name"
    },

    {
        award: "Superb Scientist (Male)",
        student: "No Name"
    },

    {
        award: "Superb Scientist (Female)",
        student: "No Name"
    },

    {
        award: "Fantastic Parent Helper",
        student: "MRS OKOTIE ISABEL OKE"
    },

    {
        award: "Commendable Pupil",
        student: "No Name"
    },

    {
        award: "Meritorious Pupil",
        student: "No Name"
    },

    {
        award: "Star Pupil",
        student: "No Name"
    }

],

    "Carnelian": [

    {
        award: "Happy Helper",
        student: "OHENHEN ZOE ELOGHOSA"
    },

    {
        award: "Diction Ambassador",
        student: "OHENHEN ZOE ELOGHOSA"
    },

    {
        award: "Astounding Attitude",
        student: "YUSUF OSHOKE VALERIE"
    },

    {
        award: "Jolly Jokester",
        student: "EKENE DARA SMART CHIMA"
    },

    {
        award: "Perfect Attendance",
        student: "OSAMUYI MAXWELL"
    },

    {
        award: "Kindness King",
        student: "OKEKE BLOSSOM CHIZITERENI"
    },

    {
        award: "Kindness Queen",
        student: "SIMON AGBENU TALIA"
    },

    {
        award: "Perfect Handwriting",
        student: "No Name"
    },

    {
        award: "Most Improved",
        student: "No Name"
    },

    {
        award: "English King",
        student: "No Name"
    },

    {
        award: "English Queen",
        student: "No Name"
    },

    {
        award: "Maths King",
        student: "No Name"
    },

    {
        award: "Maths Queen",
        student: "No Name"
    },

    {
        award: "Topnotch Techie",
        student: "No Name"
    },

    {
        award: "Superb Scientist (Male)",
        student: "No Name"
    },

    {
        award: "Superb Scientist (Female)",
        student: "No Name"
    },

    {
        award: "Fantastic Parent Helper",
        student: "No Name"
    },

    {
        award: "Commendable Pupil",
        student: "No Name"
    },

    {
        award: "Meritorious Pupil",
        student: "No Name"
    },

    {
        award: "Star Pupil",
        student: "No Name"
    }

],

        "Fluorite": [

    {
        award: "Happy Helper",
        student: "AHANNO OSAKAROME BERNICE"
    },

    {
        award: "Diction Ambassador",
        student: "EDOSA IYAYI EDOSA"
    },

    {
        award: "Astounding Attitude",
        student: "EKHATOR BLESSING OSASOGIE"
    },

    {
        award: "Jolly Jokester",
        student: "OSASENAGA DAVID AIWANFO"
    },

    {
        award: "Perfect Attendance",
        student: "EKHATOR BLESSING OSASOGIE"
    },

    {
        award: "Kindness King",
        student: "OWIE OSARODION JOSHUA"
    },

    {
        award: "Kindness Queen",
        student: "BERNICE OSAKAROME AHANNO"
    },

    {
        award: "Perfect Handwriting",
        student: "CHIKE-LOUIS CHIZITERE TREASURE"
    },

    {
        award: "Most Improved",
        student: "No Name"
    },

    {
        award: "English King",
        student: "No Name"
    },

    {
        award: "English Queen",
        student: "No Name"
    },

    {
        award: "Maths King",
        student: "No Name"
    },

    {
        award: "Maths Queen",
        student: "No Name"
    },

    {
        award: "Topnotch Techie",
        student: "No Name"
    },

    {
        award: "Superb Scientist (Male)",
        student: "No Name"
    },

    {
        award: "Superb Scientist (Female)",
        student: "No Name"
    },

    {
        award: "Fantastic Parent Helper",
        student: "MRS EKHATOR MAUREEN"
    },

    {
        award: "Commendable Pupil",
        student: "No Name"
    },

    {
        award: "Meritorious Pupil",
        student: "No Name"
    },

    {
        award: "Star Pupil",
        student: "No Name"
    }

],


        "Fluorite": [

    {
        award: "Happy Helper",
        student: "AHANNO OSAKAROME BERNICE"
    },

    {
        award: "Diction Ambassador",
        student: "EDOSA IYAYI EDOSA"
    },

    {
        award: "Astounding Attitude",
        student: "EKHATOR BLESSING OSASOGIE"
    },

    {
        award: "Jolly Jokester",
        student: "OSASENAGA DAVID AIWANFO"
    },

    {
        award: "Perfect Attendance",
        student: "EKHATOR BLESSING OSASOGIE"
    },

    {
        award: "Kindness King",
        student: "OWIE OSARODION JOSHUA"
    },

    {
        award: "Kindness Queen",
        student: "BERNICE OSAKAROME AHANNO"
    },

    {
        award: "Perfect Handwriting",
        student: "CHIKE-LOUIS CHIZITERE TREASURE"
    },

    {
        award: "Most Improved",
        student: "No Name"
    },

    {
        award: "English King",
        student: "No Name"
    },

    {
        award: "English Queen",
        student: "No Name"
    },

    {
        award: "Maths King",
        student: "No Name"
    },

    {
        award: "Maths Queen",
        student: "No Name"
    },

    {
        award: "Topnotch Techie",
        student: "No Name"
    },

    {
        award: "Superb Scientist (Male)",
        student: "No Name"
    },

    {
        award: "Superb Scientist (Female)",
        student: "No Name"
    },

    {
        award: "Fantastic Parent Helper",
        student: "MRS EKHATOR MAUREEN"
    },

    {
        award: "Commendable Pupil",
        student: "No Name"
    },

    {
        award: "Meritorious Pupil",
        student: "No Name"
    },

    {
        award: "Star Pupil",
        student: "No Name"
    }

],
    },

    "Year 5":{

        "Sapphire": [

    {
        award: "Happy Helper",
        student: "OSUNDE NOGHEGHASE DONALD"
    },

    {
        award: "Diction Ambassador",
        student: "IKPONMWOSA ABEL EXCEL"
    },

    {
        award: "Astounding Attitude",
        student: "NWANKWO KAMSIYOCHUKWU BLOSSOM"
    },

    {
        award: "Jolly Jokester",
        student: "AKINBILE OLUWASIKEMI OMOTENIOLA PEACE"
    },

    {
        award: "Perfect Attendance",
        student: "AKINBILE OLUWASIKEMI OMOTENIOLA PEACE"
    },

    {
        award: "Kindness King",
        student: "IKPONMWOSA ABEL EXCEL"
    },

    {
        award: "Kindness Queen",
        student: "OMORODION OSARUGUE NELLY"
    },

    {
        award: "Perfect Handwriting",
        student: "NWAFOR KOSISOCHUKWU MICHAEL"
    },

    {
        award: "Most Improved",
        student: "No Name"
    },

    {
        award: "English King",
        student: "No Name"
    },

    {
        award: "English Queen",
        student: "No Name"
    },

    {
        award: "Maths King",
        student: "No Name"
    },

    {
        award: "Maths Queen",
        student: "No Name"
    },

    {
        award: "Topnotch Techie",
        student: "No Name"
    },

    {
        award: "Superb Scientist (Male)",
        student: "No Name"
    },

    {
        award: "Superb Scientist (Female)",
        student: "No Name"
    },

    {
        award: "Fantastic Parent Helper",
        student: "MRS AZUKA FRANCISCA NWAFOR"
    },

    {
        award: "Commendable Pupil",
        student: "No Name"
    },

    {
        award: "Meritorious Pupil",
        student: "No Name"
    },

    {
        award: "Star Pupil",
        student: "No Name"
    }

],

        "Larimar": [

    {
        award: "Happy Helper",
        student: "NZUBECHUKWU CHIZITERE HANSEL"
    },

    {
        award: "Diction Ambassador",
        student: "OGUNRINDE KIMBERLY DARASIMI"
    },

    {
        award: "Astounding Attitude",
        student: "OJIEFOH TIMEYIN EROMOSELE"
    },

    {
        award: "Jolly Jokester",
        student: "OSAHON-EKHATOR ESEOSA"
    },

    {
        award: "Perfect Attendance",
        student: "EHIAGHE DAVID OSEIKHUEMEN"
    },

    {
        award: "Kindness King",
        student: "ORONSAYE ALEXANDER OSAYANDE"
    },

    {
        award: "Kindness Queen",
        student: "IGHODARO OGHOSA RINA"
    },

    {
        award: "Perfect Handwriting",
        student: "IDELE ELIANA ETINOSA"
    },

    {
        award: "Most Improved",
        student: "No Name"
    },

    {
        award: "English King",
        student: "No Name"
    },

    {
        award: "English Queen",
        student: "No Name"
    },

    {
        award: "Maths King",
        student: "No Name"
    },

    {
        award: "Maths Queen",
        student: "No Name"
    },

    {
        award: "Topnotch Techie",
        student: "No Name"
    },

    {
        award: "Superb Scientist (Male)",
        student: "No Name"
    },

    {
        award: "Superb Scientist (Female)",
        student: "No Name"
    },

    {
        award: "Fantastic Parent Helper",
        student: "DR. MRS PHILIPA EHONDOR ONIYAMA"
    },

    {
        award: "Commendable Pupil",
        student: "No Name"
    },

    {
        award: "Meritorious Pupil",
        student: "No Name"
    },

    {
        award: "Star Pupil",
        student: "No Name"
    }

],

        "Spectrolite": [

    {
        award: "Happy Helper",
        student: "AKHERE SOLOMON PURITY"
    },

    {
        award: "Diction Ambassador",
        student: "AKHERE SOLOMON PURITY"
    },

    {
        award: "Astounding Attitude",
        student: "EFE OSAZUWA OSAYUWAMEN ELLAISIA"
    },

    {
        award: "Jolly Jokester",
        student: "IDUORIYEKEMWEN SHILOH"
    },

    {
        award: "Perfect Attendance",
        student: "EBEGUE EHIREMEN DARREN"
    },

    {
        award: "Kindness King",
        student: "ONAIWU OSAHOSA RAPHAEL"
    },

    {
        award: "Kindness Queen",
        student: "PAX-OSIFO FLORINE"
    },

    {
        award: "Perfect Handwriting",
        student: "EDOSOMWAN DAVID OGHOSA"
    },

    {
        award: "Most Improved",
        student: "No Name"
    },

    {
        award: "English King",
        student: "No Name"
    },

    {
        award: "English Queen",
        student: "No Name"
    },

    {
        award: "Maths King",
        student: "No Name"
    },

    {
        award: "Maths Queen",
        student: "No Name"
    },

    {
        award: "Topnotch Techie",
        student: "No Name"
    },

    {
        award: "Superb Scientist (Male)",
        student: "No Name"
    },

    {
        award: "Superb Scientist (Female)",
        student: "No Name"
    },

    {
        award: "Fantastic Parent Helper",
        student: "MRS JOY EDOSOMWAN"
    },

    {
        award: "Commendable Pupil",
        student: "No Name"
    },

    {
        award: "Meritorious Pupil",
        student: "No Name"
    },

    {
        award: "Star Pupil",
        student: "No Name"
    }

],

        "Tourmaline": [

    {
        award: "Happy Helper",
        student: "OBI BERNICE IFEOMA"
    },

    {
        award: "Diction Ambassador",
        student: "ELIORA BARLOW"
    },

    {
        award: "Astounding Attitude",
        student: "NWAFOR KAMSIYOCHUKWU MICHELLE"
    },

    {
        award: "Jolly Jokester",
        student: "OSAYANDE OSAHENI MASON"
    },

    {
        award: "Perfect Attendance",
        student: "OSAYANDE OSAHENI MASON"
    },

    {
        award: "Kindness King",
        student: "JARET CHUKWUEMEKE"
    },

    {
        award: "Kindness Queen",
        student: "IDOWU EYITOLA ELSA"
    },

    {
        award: "Perfect Handwriting",
        student: "NWAFOR KAMSIYOCHUKWU MICHELLE"
    },

    {
        award: "Most Improved",
        student: "No Name"
    },

    {
        award: "English King",
        student: "No Name"
    },

    {
        award: "English Queen",
        student: "No Name"
    },

    {
        award: "Maths King",
        student: "No Name"
    },

    {
        award: "Maths Queen",
        student: "No Name"
    },

    {
        award: "Topnotch Techie",
        student: "No Name"
    },

    {
        award: "Superb Scientist (Male)",
        student: "No Name"
    },

    {
        award: "Superb Scientist (Female)",
        student: "No Name"
    },

    {
        award: "Fantastic Parent Helper",
        student: "MRS ONYINYECHI PRECIOUS JAMES-FRIDAY"
    },

    {
        award: "Commendable Pupil",
        student: "No Name"
    },

    {
        award: "Meritorious Pupil",
        student: "No Name"
    },

    {
        award: "Star Pupil",
        student: "No Name"
    }

],
    },

    "Year 6":{

        "Beryl": [

    {
        award: "Happy Helper",
        student: "ONAOLAPO OLUWADAMILADE SOLOMON"
    },

    {
        award: "Diction Ambassador",
        student: "EDOSA-IYAYI OSAIVBIE"
    },

    {
        award: "Astounding Attitude",
        student: "ARCHIBONG KUFRE MIKEL"
    },

    {
        award: "Jolly Jokester",
        student: "EBHOHIMHEN ONOSETALE NELLY"
    },

    {
        award: "Perfect Attendance",
        student: "IKIDI WOYENGIPREYE JANELLE"
    },

    {
        award: "Kindness King",
        student: "AJAYI AYOMIDE JAYDEN"
    },

    {
        award: "Kindness Queen",
        student: "IZIEKOR OSASUMWEN SKYLAR"
    },

    {
        award: "Perfect Handwriting",
        student: "ELBERT-ODEH OSASERE JAYDEN"
    },

    {
        award: "Most Improved",
        student: "No Name"
    },

    {
        award: "English King",
        student: "No Name"
    },

    {
        award: "English Queen",
        student: "No Name"
    },

    {
        award: "Maths King",
        student: "No Name"
    },

    {
        award: "Maths Queen",
        student: "No Name"
    },

    {
        award: "Topnotch Techie",
        student: "No Name"
    },

    {
        award: "Superb Scientist (Male)",
        student: "No Name"
    },

    {
        award: "Superb Scientist (Female)",
        student: "No Name"
    },

    {
        award: "Fantastic Parent Helper",
        student: "MRS KEHINDE AJAYI"
    },

    {
        award: "Commendable Pupil",
        student: "No Name"
    },

    {
        award: "Meritorious Pupil",
        student: "No Name"
    },

    {
        award: "Star Pupil",
        student: "No Name"
    }

],

    "Citrine": [

    {
        award: "Happy Helper",
        student: "EMERALD EHIREMEN OJERIAKHI"
    },

    {
        award: "Diction Ambassador",
        student: "IZOSA NATHAN ASEMOTA"
    },

    {
        award: "Astounding Attitude",
        student: "DAVID EDIKIAN ESSIEN"
    },

    {
        award: "Jolly Jokester",
        student: "SOLOMON-KING OSAHENRUMWEN OSAYATIN-EWEKA"
    },

    {
        award: "Perfect Attendance",
        student: "VALERIE OCHANYA MIKE-ATAYI"
    },

    {
        award: "Kindness King",
        student: "EMERALD EHIREMEN OJERIAKHI"
    },

    {
        award: "Kindness Queen",
        student: "BERNICE EMOESOMI ONWUDE MAMAPI"
    },

    {
        award: "Perfect Handwriting",
        student: "AADEN ERONMWON OGBOMO"
    },

    {
        award: "Most Improved",
        student: "No Name"
    },

    {
        award: "English King",
        student: "No Name"
    },

    {
        award: "English Queen",
        student: "No Name"
    },

    {
        award: "Maths King",
        student: "No Name"
    },

    {
        award: "Maths Queen",
        student: "No Name"
    },

    {
        award: "Topnotch Techie",
        student: "No Name"
    },

    {
        award: "Superb Scientist (Male)",
        student: "No Name"
    },

    {
        award: "Superb Scientist (Female)",
        student: "No Name"
    },

    {
        award: "Fantastic Parent Helper",
        student: "MRS OSAHON EKHATOR"
    },

    {
        award: "Commendable Pupil",
        student: "No Name"
    },

    {
        award: "Meritorious Pupil",
        student: "No Name"
    },

    {
        award: "Star Pupil",
        student: "No Name"
    }

],

        "Achroite": [

    {
        award: "Happy Helper",
        student: "OSASUYI DANIEL ERIYO"
    },

    {
        award: "Diction Ambassador",
        student: "IFEANYICHUKWU MAXWELL OBUYE"
    },

    {
        award: "Astounding Attitude",
        student: "ZOE EFEOGHENE ONOKPASA"
    },

    {
        award: "Jolly Jokester",
        student: "VIAN CHIMAOBI CHIDIEBERE"
    },

    {
        award: "Perfect Attendance",
        student: "ZOE EFEOGHENE ONOKPASA"
    },

    {
        award: "Kindness King",
        student: "OSASUYI DANIEL ERIYO"
    },

    {
        award: "Kindness Queen",
        student: "SOPHIA CHIKANYIMA FRED"
    },

    {
        award: "Perfect Handwriting",
        student: "OLUWAKEMI DANIELLA OSHO"
    },

    {
        award: "Most Improved",
        student: "No Name"
    },

    {
        award: "English King",
        student: "No Name"
    },

    {
        award: "English Queen",
        student: "No Name"
    },

    {
        award: "Maths King",
        student: "No Name"
    },

    {
        award: "Maths Queen",
        student: "No Name"
    },

    {
        award: "Topnotch Techie",
        student: "No Name"
    },

    {
        award: "Superb Scientist (Male)",
        student: "No Name"
    },

    {
        award: "Superb Scientist (Female)",
        student: "No Name"
    },

    {
        award: "Fantastic Parent Helper",
        student: "MRS OSARIEMEN UWUIGBUSUN"
    },

    {
        award: "Commendable Pupil",
        student: "No Name"
    },

    {
        award: "Meritorious Pupil",
        student: "No Name"
    },

    {
        award: "Star Pupil",
        student: "No Name"
    }

],
    }
}
// ==========================================
// CURRENT SELECTION
// ==========================================

let currentYear = "";
let currentClass = "";

// ==========================================
// OPEN PAGE TWO
// ==========================================

menuButtons.forEach(button=>{

    button.addEventListener("click",()=>{

        currentYear = button.dataset.year;

        yearTitle.textContent = currentYear;

        page1.style.display = "none";

        page2.style.display = "flex";

        loadClasses(currentYear);

    });

});

// ==========================================
// LOAD CLASSES
// ==========================================

function loadClasses(year){

    classGrid.innerHTML = "";

    const list = classes[year];

    if(!list){

        classGrid.innerHTML = "<p>No classes available.</p>";

        return;

    }

    list.forEach(className=>{

        const button = document.createElement("button");

        button.className = "menu-btn";

        button.textContent = className;

        button.addEventListener("click",()=>{

            openHonourRoll(year,className);

        });

        classGrid.appendChild(button);

    });

}

// ==========================================
// OPEN HONOUR ROLL
// ==========================================

function openHonourRoll(year, className){

    currentYear = year;
    currentClass = className;

    classTitle.textContent = year + " - " + className;

    page2.style.display = "none";
    page3.style.display = "flex";

    // Clear previous content
    awardContainer.innerHTML = "";

    // Academic Honours (Year 2 - Year 6 only)

    if(academicYears.includes(year)){

        const academicDiv = document.createElement("div");
        academicDiv.id = "academicAwards";

        awardContainer.appendChild(academicDiv);

        displayAcademicHonours(year);

    }

    // Normal Class Awards

    const classDiv = document.createElement("div");
    classDiv.id = "classAwards";

    awardContainer.appendChild(classDiv);

    // Get the awards for the selected class

    const awards = honourRoll[year][className] || [];

    if(awards.length === 0){

        classDiv.innerHTML = `

            <div class="no-data">

                No awards added yet.

            </div>

        `;

        return;

    }

    awards.forEach(item=>{

        const card = document.createElement("div");

        card.className = "award-card";

        card.innerHTML = `

            <div class="award-left">

                <div class="award-icon">🏆</div>

                <div>

                    <div class="award-title">

                        ${item.award}

                    </div>

                </div>

            </div>

            <div class="student-name">

                ${item.student}

            </div>

        `;

        classDiv.appendChild(card);

    });

}
// ==========================================
// DISPLAY ACADEMIC HONOURS
// ==========================================

function displayAcademicHonours(year){

    const academicContainer = document.getElementById("academicAwards");

    if(!academicContainer) return;

    let html = "";

    if(year === "Year 2" ||
       year === "Year 3" ||
       year === "Year 4" ||
       year === "Year 5"){

        html += `

        <div class="award-card star-card">

            <div class="award-left">

                <div class="award-icon">⭐</div>

                <div class="award-title">
                    Star Pupil
                </div>

            </div>

            <div class="student-name">
                Student Name
                <br>
                <small>Average Score</small>
            </div>

        </div>

        <div class="award-card meritorious-card">

            <div class="award-left">

                <div class="award-icon">🥈</div>

                <div class="award-title">
                    Meritorious Pupil
                </div>

            </div>

            <div class="student-name">
                Student Name
                <br>
                <small>Average Score</small>
            </div>

        </div>

        <div class="award-card commendable-card">

            <div class="award-left">

                <div class="award-icon">🥉</div>

                <div class="award-title">
                    Commendable Pupil
                </div>

            </div>

            <div class="student-name">
                Student Name
                <br>
                <small>Average Score</small>
            </div>

        </div>

        `;

    }

    if(year === "Year 6"){

        html += `

        <div class="award-card star-card">

            <div class="award-left">

                <div class="award-icon">⭐</div>

                <div class="award-title">
                    Star Pupil
                </div>

            </div>

            <div class="student-name">
                Student Name
                <br>
                <small>Average Score</small>
            </div>

        </div>

        <div class="award-card meritorious-card">

            <div class="award-left">

                <div class="award-icon">🥈</div>

                <div class="award-title">
                    Meritorious Pupil
                </div>

            </div>

            <div class="student-name">
                Student Name
                <br>
                <small>Average Score</small>
            </div>

        </div>

        <div class="award-card commendable-card">

            <div class="award-left">

                <div class="award-icon">🥉</div>

                <div class="award-title">
                    Commendable Pupil
                </div>

            </div>

            <div class="student-name">
                Student Name
                <br>
                <small>Average Score</small>
            </div>

        </div>

        <div class="award-card graduating-card">

            <div class="award-left">

                <div class="award-icon">🏆</div>

                <div class="award-title">
                    Best Graduating Student<br>
                    2025/2026 Academic Session
                </div>

            </div>

            <div class="student-name">
                Student Name
                <br>
                <small>Average Score</small>
            </div>

        </div>

        `;

    }

    academicContainer.innerHTML = html;

}

// ==========================================
// BACK BUTTONS
// ==========================================

backHome.addEventListener("click",()=>{

    page2.style.display="none";

    page1.style.display="flex";

});

backClasses.addEventListener("click",()=>{

    page3.style.display="none";

    page2.style.display="flex";

});

