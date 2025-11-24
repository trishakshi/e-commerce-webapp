import DashboardOutlinedIcon from '@mui/icons-material/DashboardOutlined';
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined';
import ClassOutlinedIcon from '@mui/icons-material/ClassOutlined';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import PeopleAltOutlinedIcon from '@mui/icons-material/PeopleAltOutlined';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';

export const menuList = [
    {
        id: 1,
        title: 'Dashboard',
        icon: DashboardOutlinedIcon,
        link: '/admin/dashboard'
    },
    {
        id: 2,
        title: 'Products',
        icon: Inventory2OutlinedIcon,
        link: '/admin/products'
    },
    {
        id: 3,
        title: 'Categories',
        icon: ClassOutlinedIcon,
        link: '/admin/categories'
    },
    {
        id: 4,
        title: 'Orders',
        icon: ShoppingCartOutlinedIcon,
        link: '/admin/orders'
    },
    {
        id: 5,
        title: 'Customers',
        icon: PeopleAltOutlinedIcon,
        link: '/admin/customers'
    },
    {
        id: 6,
        title: 'Settings',
        icon: SettingsOutlinedIcon,
        link: '/admin/settings'
    },
];