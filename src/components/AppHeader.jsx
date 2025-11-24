import { AppBar, Breadcrumbs, Toolbar, Typography } from '@mui/material'
import NavigateNextOutlinedIcon from '@mui/icons-material/NavigateNextOutlined';
import LogoutOutlinedIcon from '@mui/icons-material/LogoutOutlined';
import { useLocation } from 'react-router-dom';
import { menuList } from '../utils/AdminMenuList';
import styles from '../styles/admin/AppHeader.module.css';

const AppHeader = () => {
    const { pathname } = useLocation();
    const page = menuList.find(item => item.link === pathname);

    return (
        <AppBar>
            <Toolbar>
                <Breadcrumbs separator={<NavigateNextOutlinedIcon
                 sx={(theme) => ({
                            color: theme.palette.text.disabled
                        })}
                />} className={styles.breadcrumbsContainer}>
                    <Typography className={styles.admin}
                        sx={(theme) => ({
                            color: theme.palette.text.secondary
                        })}
                    >Admin</Typography>
                    <Typography className={styles.pageName}
                        sx={(theme) => ({
                            color: theme.palette.text.primary
                        })}
                    >{page.title}</Typography>
                </Breadcrumbs>
                <LogoutOutlinedIcon
                    sx={(theme) => ({
                        fontSize: 24,
                        color: theme.palette.text.disabled
                    })}
                />
            </Toolbar>
        </AppBar>
    )
}

export default AppHeader