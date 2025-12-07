import {
    MdAccountCircle,
    MdAttachMoney,
    MdDescription,
    MdHome,
    MdNotificationAdd,
    MdPeople,
    MdSettings,
    MdTag,
    MdVolunteerActivism
} from "react-icons/md";
import { VerticalNavItemsType } from "src/@core/layouts/types";

const navigation = (): VerticalNavItemsType => {
    return [
        {
            title: "الصفحة الرئيسية",
            path: "/",
        },

        {
            title: "الفلاتر الرئيسية:",
            path: "/users",
            links: [
                {
                    title: "الرياضة",
                    path: "/users"
                },

                {
                    title: "نادي الانكليزية",
                    path: "/users/add"
                },
                {
                    title: "المكتبة",
                    path: "/users/add"
                }
            ]
        },

        // {
        //     title: "الفلاتر الفرعية 2",
        //     path: "/contributors",
        //     links: [
        //         {
        //             title: "قائمة المساهمين",
        //             path: "/contributors"
        //         },

        //         {
        //             title: "إضافة مساهم",
        //             path: "/contributors/add"
        //         }
        //     ]
        // },

        // {
        //     title: "الفلاتر الفرعية 3",
        //     path: "/beneficiaries",
        //     links: [
        //         {
        //             title: "قائمة المستفيدين",
        //             path: "/beneficiaries"
        //         },

        //         {
        //             title: "إضافة مستفيد",
        //             path: "/beneficiaries/add"
        //         },

        //         {
        //             title: "طلبات المعونة",
        //             path: "/beneficiaries/aid-requests"
        //         },

        //         {
        //             title: "طلبات التسجيل",
        //             path: "/beneficiaries/registration-requests"
        //         }
        //     ]
        // },

        // {
        //     title: "الفلاتر الفرعية 4",
        //     path: "/donations",
        //     icon: <MdAttachMoney fontSize={24} />,
        //     links: [
        //         {
        //             title: "قائمة التبرعات",
        //             path: "/donations"
        //         },

        //         {
        //             title: "إضافة تبرع",
        //             path: "/donations/add"
        //         },

        //         {
        //             title: "عمليات التوزيع",
        //             path: "/donations/aid-distributions"
        //         }
        //     ]
        // },

        // {
        //     title: "التقييمات",
        //     path: "/tags",
        //     icon: <MdTag fontSize={24} />,
        //     links: [
        //         {
        //             title: "قائمة التقييمات",
        //             path: "/tags"
        //         },

        //         {
        //             title: "أنواع التقييمات",
        //             path: "/tags/categories"
        //         }
        //     ]
        // },

        // {
        //     title: "الإعدادات",
        //     path: "/settings",
        //     icon: <MdSettings fontSize={24} />,
        //     links: [
        //         {
        //             title: "ميزات النظام",
        //             path: "/settings/feature-controls"
        //         },

        //         {
        //             title: "أدوار المستخدمين",
        //             path: "/settings/roles"
        //         },

        //         {
        //             title: "الخيارات الديناميكية",
        //             links: [
        //                 {
        //                     title: "المساكن",
        //                     path: "/settings/accomodations"
        //                 },

        //                 {
        //                     title: "مستويات التعليم",
        //                     path: "/settings/education-levels"
        //                 },

        //                 {
        //                     title: "أنواع التبرعات",
        //                     path: "/settings/donation-types"
        //                 },

        //                 {
        //                     title: "الحالات الاجتماعية",
        //                     path: "/settings/social-statuses"
        //                 },

        //                 {
        //                     title: "مصادر الدخل",
        //                     path: "/settings/income-sources"
        //                 }
        //             ]
        //         }
        //     ]
        // },

        // {
        //     title: "الإشعارات",
        //     path: "/notifications",
        //     icon: <MdNotificationAdd fontSize={24} />,
        //     links: [
        //         {
        //             path: "/notifications",
        //             title: "جميع الإشعارات"
        //         },

        //         {
        //             path: "/notifications/my-notifications",
        //             title: "الإشعارات الخاصة بي"
        //         }
        //     ]
        // },

        // {
        //     title: "التقارير",
        //     path: "/reports",
        //     icon: <MdDescription fontSize={24} />
        // }

        // {
        //     title: "Dashboard",
        //     icon: HomeOutline,
        //     path: "/"
        // },
        // {
        //     title: "Account Settings",
        //     icon: AccountCogOutline,
        //     path: "/account-settings"
        // },
        // {
        //     sectionTitle: "Pages"
        // },
        // {
        //     title: "Login",
        //     icon: Login,
        //     path: "/pages/login",
        //     openInNewTab: true
        // },
        // {
        //     title: "Register",
        //     icon: AccountPlusOutline,
        //     path: "/pages/register",
        //     openInNewTab: true
        // },
        // {
        //     title: "Error",
        //     icon: AlertCircleOutline,
        //     path: "/pages/error",
        //     openInNewTab: true
        // },
        // {
        //     sectionTitle: "User Interface"
        // },
        // {
        //     title: "Typography",
        //     icon: FormatLetterCase,
        //     path: "/typography"
        // },
        // {
        //     title: "Icons",
        //     path: "/icons",
        //     icon: GoogleCirclesExtended
        // },
        // {
        //     title: "Cards",
        //     icon: CreditCardOutline,
        //     path: "/cards"
        // },
        // {
        //     title: "Tables",
        //     icon: Table,
        //     path: "/tables"
        // },
        // {
        //     icon: CubeOutline,
        //     title: "Form Layouts",
        //     path: "/form-layouts"
        // }
    ];
};

export default navigation;
