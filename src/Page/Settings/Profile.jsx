import { useState } from "react";
import EditPorile from "./EditPorile";
import { FaEdit } from "react-icons/fa";
import img1 from "../../../public/image/Profile.png";



const Profile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const user = {
    name: "Jane D.",
    email: "jane@gmail.com",
    store: "Ubreakfix Store",
    address: "123 Main Street, New York, NY 10001",
    avatar: img1,
  };

  const handleSave = () => {
    setIsEditing(false);
    // Here you might want to update the user data from the form
  };

  return (
    <div className="p-6">
      <div className="max-w-3xl">
        <div className=" items-start gap-6">
          {/* profile image and edit 1st part*/}
          <div>
            <h1 className="mb-1">Profile Image</h1>
            <div className=" relative z-10 flex-shrink-0">
              <img
                src={user.avatar}
                alt="avatar"
                className="w-20 h-20 rounded-full object-cover"
              />
              <div className="-mt-8 ml-20 absolute z-20">
                {isEditing ? (
                  <button className="bg-[#7AA3CC] hover:bg-white/12 rounded-md p-1 shadow-md" aria-label="edit-avatar" disabled>
                    <FaEdit className="text-xl"/>
                  </button>
                ) : (
                  <button onClick={() => setIsEditing(true)} className="gradient-dashboard-btn h-8  text-sm   mt-2">
                    Edit Profile
                  </button>
                )}
              </div>
            </div>
          </div>

          {isEditing ? (
            <EditPorile onSave={handleSave} />
          ) : (
            <div className="mt-4">
              <div className="flex-1 ">
                <div className="grid grid-cols-1 gap-4 ">
                  <div className="flex items-center gap-4">
                    <div className="text-sm text-white/60 w-40">Full Name:</div>
                    <div className="text-white">{user.name}</div>
                  </div> <hr  className="w-7/12 text-[#192D71]"/>

                  <div className="flex items-center gap-4">
                    <div className="text-sm text-white/60 w-40">Email:</div>
                    <div className="text-white">{user.email}</div>
                  </div> <hr  className="w-7/12 text-[#192D71]"/>


                  <div className="flex items-center gap-4">
                    <div className="text-sm text-white/60 w-40">Store Name:</div>
                    <div className="text-white">{user.store}</div>
                  </div> <hr  className="w-7/12 text-[#192D71]"/>


                  <div className="flex items-start gap-4">
                    <div className="text-sm text-white/60 w-40">
                      Store Address:
                    </div>
                    <div className="text-white">{user.address}</div>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default Profile;
