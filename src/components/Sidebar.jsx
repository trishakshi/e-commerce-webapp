import { List, ListItem, ListItemButton, ListItemIcon, ListItemText, Paper, Stack, Typography } from '@mui/material'
import logo from '../assets/logomark.svg'
import styles from '../styles/admin/Sidebar.module.css'
import { Link, useLocation } from 'react-router-dom';
import { menuList } from '../utils/AdminMenuList';

const Sidebar = () => {
    const { pathname } = useLocation();

    return (
        <Paper
            sx={(theme) => ({
                flex: '0 0 250px',
                borderRightWidth: 1,
                borderRightStyle: 'solid',
                borderRightColor: theme.palette.divider,
                borderRadius: 0,
                backgroundColor: theme.palette.background.paper,
                boxShadow: 'unset',
            })}
        >
            <Stack direction='row' alignItems='center' justifyContent='center' className={styles.logoContainer}>
                <img src={logo} />
                <Typography className={styles.logoText}
                    sx={(theme) => ({
                        color: theme.palette.primary.main
                    })}
                >Admin</Typography>
            </Stack>

            <List className={styles.list}>
                {
                    menuList.map((menu) => (
                        <ListItem key={menu.id} disablePadding className={styles.listItem}>
                            <ListItemButton
                                component={Link}
                                to={menu.link}
                                className={`${styles.listItemButton} ${pathname === menu.link ? 'active' : ''}`}
                                sx={(theme) => ({
                                    '&:hover, &:active, &.active': {
                                        borderRadius: '8px',
                                        backgroundColor: theme.palette.background.default
                                    }
                                })}
                                >
                                <ListItemIcon
                                    sx={(theme) => ({
                                        color: theme.palette.primary.main
                                    })}
                                ><menu.icon/></ListItemIcon>
                                <ListItemText
                                    className={styles.listItemText}
                                    sx={(theme) => ({
                                        color: theme.palette.primary.main
                                    })}
                                >{menu.title}</ListItemText>
                            </ListItemButton>
                        </ListItem>
                    ))
                }
            </List>
        </Paper>
    )
}

export default Sidebar