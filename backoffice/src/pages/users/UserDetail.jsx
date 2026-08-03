// import { useEffect,useState } from "react";
// import { useParams } from "react-router-dom";
// import api from "../../services/api";

// export default function UserDetail(){

//     const { id } = useParams();

//     const [user,setUser] = useState(null);

//     const getUser = async () => {

//         try{

//             const res = await api.get(
//                 `/admin/users/${id}`
//             );

//             setUser(res.data);

//         }catch(error){

//             console.log(error);

//         }
//     }

//     useEffect(()=>{

//         getUser();

//     },[]);

//     if(!user){

//         return <h2>Loading...</h2>;

//     }

//     const profile = user.user_profile;

//     return(

//         <div style={{padding:"20px"}}>

//             <h1>User Detail</h1>

//             <hr/>

//             <h3>Account</h3>

//             <p>
//                 <strong>ID :</strong>
//                 {user.id}
//             </p>

//             <p>
//                 <strong>Name :</strong>
//                 {user.name}
//             </p>

//             <p>
//                 <strong>Email :</strong>
//                 {user.email}
//             </p>

//             <p>
//                 <strong>Verified :</strong>
//                 {
//                     user.email_verified_at
//                     ? "Yes"
//                     : "No"
//                 }
//             </p>

//             {
//                 profile &&
//                 <>
//                     <hr/>

//                     <h3>Profile</h3>

//                     <p>
//                         <strong>Username :</strong>
//                         {profile.username}
//                     </p>

//                     <p>
//                         <strong>Gender :</strong>
//                         {profile.gender}
//                     </p>

//                     <p>
//                         <strong>Age :</strong>
//                         {profile.age}
//                     </p>

//                     <p>
//                         <strong>Weight :</strong>
//                         {profile.weight}
//                     </p>

//                     <p>
//                         <strong>Goal Weight :</strong>
//                         {profile.goal_weight}
//                     </p>

//                     <p>
//                         <strong>Height :</strong>
//                         {profile.height}
//                     </p>

//                     <p>
//                         <strong>Goal :</strong>
//                         {profile.goal}
//                     </p>

//                     <p>
//                         <strong>Level :</strong>
//                         {profile.activity_level}
//                     </p>

//                     <p>
//                         <strong>Training Days :</strong>
//                         {profile.training_days}
//                     </p>

//                     <p>
//                         <strong>Meal Planning :</strong>
//                         {profile.meal_planning}
//                     </p>

//                 </>
//             }

//         </div>
//     );
// }



import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../services/api";
import AdminLayout from "../../layouts/AdminLayout";

export default function UserDetail() {

    const { id } = useParams();

    const [user, setUser] = useState(null);

    const getUser = async () => {

        try {

            const res = await api.get(
                `/admin/users/${id}`
            );

            setUser(res.data);

        } catch (error) {

            console.log(error);

        }
    }

    useEffect(() => {

        getUser();

    }, []);

    if (!user) {

        return (
            <AdminLayout>
                <p className="loading-text">Loading...</p>
            </AdminLayout>
        );

    }

    const profile = user.user_profile;

    return (

        <AdminLayout>

            <h1 className="page-title">User Detail</h1>
            <p className="page-subtitle">Informations complètes de l'utilisateur</p>

            <div className="detail-card">

                <div className="detail-section-title">Account</div>

                <div className="detail-grid">

                    <div className="detail-item">
                        <span className="detail-label">ID</span>
                        <span className="detail-value">{user.id}</span>
                    </div>

                    <div className="detail-item">
                        <span className="detail-label">Name</span>
                        <span className="detail-value">{user.name}</span>
                    </div>

                    <div className="detail-item">
                        <span className="detail-label">Email</span>
                        <span className="detail-value">{user.email}</span>
                    </div>

                    <div className="detail-item">
                        <span className="detail-label">Verified</span>
                        <span className="detail-value">
                            {
                                user.email_verified_at
                                    ? "Yes"
                                    : "No"
                            }
                        </span>
                    </div>

                </div>

            </div>

            {
                profile &&
                <div className="detail-card">

                    <div className="detail-section-title">Profile</div>

                    <div className="detail-grid">

                        <div className="detail-item">
                            <span className="detail-label">Username</span>
                            <span className="detail-value">{profile.username}</span>
                        </div>

                        <div className="detail-item">
                            <span className="detail-label">Gender</span>
                            <span className="detail-value">{profile.gender}</span>
                        </div>

                        <div className="detail-item">
                            <span className="detail-label">Age</span>
                            <span className="detail-value">{profile.age}</span>
                        </div>

                        <div className="detail-item">
                            <span className="detail-label">Weight</span>
                            <span className="detail-value">{profile.weight}</span>
                        </div>

                        <div className="detail-item">
                            <span className="detail-label">Goal Weight</span>
                            <span className="detail-value">{profile.goal_weight}</span>
                        </div>

                        <div className="detail-item">
                            <span className="detail-label">Height</span>
                            <span className="detail-value">{profile.height}</span>
                        </div>

                        <div className="detail-item">
                            <span className="detail-label">Goal</span>
                            <span className="detail-value">{profile.goal}</span>
                        </div>

                        <div className="detail-item">
                            <span className="detail-label">Level</span>
                            <span className="detail-value">{profile.activity_level}</span>
                        </div>

                        <div className="detail-item">
                            <span className="detail-label">Training Days</span>
                            <span className="detail-value">{profile.training_days}</span>
                        </div>

                        <div className="detail-item">
                            <span className="detail-label">Meal Planning</span>
                            <span className="detail-value">{profile.meal_planning}</span>
                        </div>

                    </div>

                </div>
            }

        </AdminLayout>
    );
}