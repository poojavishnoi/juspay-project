import { GoBug } from "react-icons/go";
import { BiUser } from "react-icons/bi";
import { IoIosRadio } from "react-icons/io";
import ListingComponent from "./listingComponent";

function RigthCol() {
  const activityList = [
    {
      title: "You have a bug that needs to be fixed",
      time: "Just now",
      imgAddress:
        "https://images.unsplash.com/photo-1603415526960-f7e0328c63b1?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDR8fHByb2ZpbGV8ZW58MHx8MHx8fDA%3D",
    },
    {
      title: "Released a new version",
      time: "59 minutes ago",
      imgAddress:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHByb2ZpbGV8ZW58MHx8MHx8fDA%3D",
    },
    {
      title: "Submitted a bug",
      time: "12 hours ago",
      imgAddress:
        "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjh8fHByb2ZpbGV8ZW58MHx8MHx8fDA%3D",
    },
    {
      title: "Modified A data in Page X",
      time: "Today, 11:59 AM",
      imgAddress:
        "https://images.unsplash.com/photo-1600180758890-6b94519a8ba6?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTl8fHByb2ZpbGV8ZW58MHx8MHx8fDA%3D",
    },
    {
      title: "Deleted a page in Project X",
      time: "Feb 2, 2023",
      imgAddress:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDB8fHByb2ZpbGV8ZW58MHx8MHx8fDA%3D",
    },
  ];
  const contactsList = [
    {
      title: "Natali Craig",
      imgAddress:
        "https://images.unsplash.com/photo-1603415526960-f7e0328c63b1?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDR8fHByb2ZpbGV8ZW58MHx8MHx8fDA%3D",
    },
    {
      title: "Drew Cano",
      imgAddress:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHByb2ZpbGV8ZW58MHx8MHx8fDA%3D",
    },
    {
      title: "Orlando Diggs",
      imgAddress:
        "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjh8fHByb2ZpbGV8ZW58MHx8MHx8fDA%3D",
    },
    {
      title: "Andi Lane",
      imgAddress:
        "https://images.unsplash.com/photo-1600180758890-6b94519a8ba6?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTl8fHByb2ZpbGV8ZW58MHx8MHx8fDA%3D",
    },
    {
      title: "Kate Morrison",
      imgAddress:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDB8fHByb2ZpbGV8ZW58MHx8MHx8fDA%3D",
    },
  ];
  const notificationsList = [
    {
      title: "You have a bug that needs to be fixed",
      time: "Just now",
      notificationType: "bug",
      classes: "bg-blue-100",
      iconComponent: <GoBug size={18} />,
    },
    {
      title: "New user registered",
      time: "59 minutes ago",
      notificationType: "registration",
      iconComponent: <BiUser size={18} />,
      classes: " bg-stone-100",
    },
    {
      title: "You have a bug that needs to be fixed",
      time: "12 hours ago",
      notificationType: "bug",
      classes: "bg-blue-100",
      iconComponent: <GoBug size={18} />,
    },
    {
      title: "Andi Lane subscribed to you",
      time: "Today, 11:59 AM",
      notificationType: "subscription",
      classes: "bg-stone-100",
      iconComponent: <IoIosRadio size={18} />,
    },
  ];
  return (
    <div className="flex flex-col h-full gap-4 p-6 text-sm dark:bg-black dark:text-white w-fit ">
      <ListingComponent title="Notifications" list={notificationsList} />
      <ListingComponent title="Activities" list={activityList} showTimeline />
      <ListingComponent title="Contacts" list={contactsList} />
    </div>
  );
}

export default RigthCol;
