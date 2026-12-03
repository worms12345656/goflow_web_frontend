// material-ui
// project import
// assets
// import {
//   collection,
//   addDoc,
//   where,
//   serverTimestamp,
//   onSnapshot,
//   query,
//   orderBy,
//   updateDoc,
//   doc,
// } from "firebase/firestore";

// sx styles
// const avatarSX = {
//   width: 36,
//   height: 36,
//   fontSize: "1rem"
// };

// const actionSX = {
//   mt: "6px",
//   ml: 1,
//   top: "auto",
//   right: "auto",
//   alignSelf: "flex-start",

//   transform: "none"
// };

// const NotificationItem = ({ notification }) => {
//   const createdAtDate = notification.createdAt.toDate();
//   const relativeTime = formatDistanceToNow(createdAtDate);
//   const formattedDate = format(createdAtDate, "ha");
//   const notificationType = notification.messageType;

//   const handleOnClick = () => {
//     if (notification && notification.redirectUrl) {
//       window.location.href = notification.redirectUrl;
//     }
//   };

//   let icon = <GiftOutlined />;
//   if (notificationType === "chat") {
//     icon = <MarkUnreadChatAltIcon />;
//   } else if (notificationType == "page") {
//     icon = <PhonelinkIcon />;
//   }

//   return (
//     <>
//       <ListItemButton
//         onClick={() => {
//           handleOnClick();
//         }}
//         sx={{
//           backgroundColor: notification && notification.isSeen ? "grey.200" : null
//         }}
//       >
//         <ListItemAvatar>
//           <Avatar
//             sx={{
//               color: "primary.main",
//               bgcolor: "success.lighter"
//             }}
//           >
//             {icon}
//           </Avatar>
//         </ListItemAvatar>
//         <ListItemText primary={<Typography variant="h6">{notification.message}</Typography>} secondary={relativeTime} />
//         <ListItemSecondaryAction>
//           <Typography variant="caption" noWrap>
//             {formattedDate}
//           </Typography>
//         </ListItemSecondaryAction>
//       </ListItemButton>
//       <Divider />
//     </>
//   );
// };

const Notification = () => {
  return null;
  // const { t } = useTranslation();

  // const theme = useTheme();
  // const matchesXs = useMediaQuery(theme.breakpoints.down("md"));

  // const anchorRef = useRef(null);
  // const [open, setOpen] = useState(false);
  // const handleToggle = () => {
  //   setOpen((prevOpen) => !prevOpen);
  // };

  // const [isSeenAll, setIsSeenAll] = useState(false);

  // const handleSeenAll = async () => {
  //   if (isSeenAll) {
  //     return;
  //   }
  //   // await handleMarkAsSeenAllNotifications(notifications);
  //   setIsSeenAll(true);
  // };

  // const handleClose = (event) => {
  //   if (anchorRef.current && anchorRef.current.contains(event.target)) {
  //     return;
  //   }
  //   setOpen(false);
  // };

  // const iconBackColorOpen = "grey.300";
  // const iconBackColor = "grey.100";

  // const { user } = useSelector((state) => state.auth);

  // const [notifications, setNotifications] = useState([]);
  // // const notificationsRef = collection(db, "notifications");

  // useEffect(() => {
  //   setIsSeenAll(false);
  //   let unsubscribe = () => {};
  //   if (user) {
  //     const queryNotifcations = query(
  //       notificationsRef,
  //       where("userId", "==", user.id)
  //     );
  //     unsubscribe = onSnapshot(queryNotifcations, (snapshot) => {
  //       let temps = [];
  //       snapshot.forEach((doc) => {
  //         const data = doc.data();
  //         temps.push({ ...data, id: doc.id });
  //       });
  //       setNotifications(temps);
  //     });
  //   }
  //   return () => unsubscribe();
  // }, [user]);

  // return (
  //   <Box sx={{ flexShrink: 0, ml: 0.75 }}>
  //     <IconButton
  //       disableRipple
  //       color="secondary"
  //       sx={{
  //         color: "text.primary",
  //         bgcolor: open ? iconBackColorOpen : iconBackColor,
  //       }}
  //       aria-label="open profile"
  //       ref={anchorRef}
  //       aria-controls={open ? "profile-grow" : undefined}
  //       aria-haspopup="true"
  //       onClick={handleToggle}
  //     >
  //       <Badge badgeContent={notifications.length} color="primary">
  //         <BellOutlined />
  //       </Badge>
  //     </IconButton>
  //     <Popper
  //       placement={matchesXs ? "bottom" : "bottom-end"}
  //       open={open}
  //       anchorEl={anchorRef.current}
  //       role={undefined}
  //       transition
  //       disablePortal
  //       popperOptions={{
  //         modifiers: [
  //           {
  //             name: "offset",
  //             options: {
  //               offset: [matchesXs ? -5 : 0, 9],
  //             },
  //           },
  //         ],
  //       }}
  //     >
  //       {({ TransitionProps }) => (
  //         <Transitions type="fade" in={open} {...TransitionProps}>
  //           <Paper
  //             sx={{
  //               // boxShadow: theme.customShadows.z1,
  //               width: "100%",
  //               minWidth: 285,
  //               maxWidth: 420,
  //               [theme.breakpoints.down("md")]: {
  //                 maxWidth: 285,
  //               },
  //               backgroundColor: "transparent", // Set background color to transparent
  //               boxShadow: "none", // Optional: Remove box shadow
  //             }}
  //           >
  //             <ClickAwayListener onClickAway={handleClose}>
  //               <MainCard
  //                 title={t("Notifications")}
  //                 elevation={0}
  //                 border={false}
  //                 content={false}
  //                 secondary={
  //                   !isSeenAll ? (
  //                     <Tooltip title={t("Mark as seen")}>
  //                       <IconButton size="small" onClick={handleSeenAll}>
  //                         <CheckCircleOutlineIcon
  //                           sx={{
  //                             color: "primary.main",
  //                           }}
  //                         />
  //                       </IconButton>
  //                     </Tooltip>
  //                   ) : null
  //                 }
  //               >
  //                 <List
  //                   component="nav"
  //                   sx={{
  //                     p: 0,
  //                     "& .MuiListItemButton-root": {
  //                       py: 0.5,
  //                       "& .MuiAvatar-root": avatarSX,
  //                       "& .MuiListItemSecondaryAction-root": {
  //                         ...actionSX,
  //                         position: "relative",
  //                       },
  //                     },
  //                   }}
  //                 >
  //                   {notifications.map((notification, index) => {
  //                     return (
  //                       <NotificationItem
  //                         key={index}
  //                         notification={notification}
  //                       />
  //                     );
  //                   })}
  //                 </List>
  //               </MainCard>
  //             </ClickAwayListener>
  //           </Paper>
  //         </Transitions>
  //       )}
  //     </Popper>
  //   </Box>
  // );
};

export default Notification;
