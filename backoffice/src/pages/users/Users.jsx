// import { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import api from "../../services/api";

// export default function Users() {

//     const [users,setUsers] = useState([]);

//     const getUsers = async () => {

//         try{

//             const res = await api.get("/admin/users");

//             setUsers(res.data);

//         }catch(error){

//             console.log(error);

//         }
//     }

//     useEffect(()=>{

//         getUsers();

//     },[]);

//     return(
//         <div style={{padding:"20px"}}>

//             <h1>
//                 Users ({users.length})
//             </h1>

//             <table
//                 border="1"
//                 cellPadding="10"
//                 width="100%"
//             >

//                 <thead>

//                     <tr>

//                         <th>ID</th>
//                         <th>Name</th>
//                         <th>Email</th>
//                         <th>Verified</th>
//                         <th>Username</th>
//                         <th>Goal</th>
//                         <th>Action</th>

//                     </tr>

//                 </thead>

//                 <tbody>

//                     {users.map(user => (

//                         <tr key={user.id}>

//                             <td>{user.id}</td>

//                             <td>{user.name}</td>

//                             <td>{user.email}</td>

//                             <td>
//                                 {
//                                     user.email_verified_at
//                                     ? "✅"
//                                     : "❌"
//                                 }
//                             </td>

//                             <td>
//                                 {
//                                     user.user_profile?.username
//                                     || "-"
//                                 }
//                             </td>

//                             <td>
//                                 {
//                                     user.user_profile?.goal
//                                     || "-"
//                                 }
//                             </td>

//                             <td>

//                                 <Link
//                                     to={`/users/${user.id}`}
//                                 >
//                                     View
//                                 </Link>

//                             </td>

//                         </tr>

//                     ))}

//                 </tbody>

//             </table>

//         </div>
//     );
// }



import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";
import AdminLayout from "../../layouts/AdminLayout";

export default function Users() {

    const [users, setUsers] = useState([]);

    const getUsers = async () => {

        try {

            const res = await api.get("/admin/users");

            setUsers(res.data);

        } catch (error) {

            console.log(error);

        }
    }

    useEffect(() => {

        getUsers();

    }, []);

    return (
        <AdminLayout>

            <div className="page-header-row">
                <div>
                    <h1 className="page-title">Users ({users.length})</h1>
                    <p className="page-subtitle">Liste des utilisateurs inscrits</p>
                </div>
            </div>

            <div className="table-card">

                <table className="data-table">

                    <thead>

                        <tr>

                            <th>ID</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Verified</th>
                            <th>Username</th>
                            <th>Goal</th>
                            <th>Action</th>

                        </tr>

                    </thead>

                    <tbody>

                        {users.map(user => (

                            <tr key={user.id}>

                                <td>{user.id}</td>

                                <td>{user.name}</td>

                                <td>{user.email}</td>

                                <td>
                                    {
                                        user.email_verified_at
                                            ? <span className="pill pill-success">✅ Vérifié</span>
                                            : <span className="pill pill-danger">❌ Non vérifié</span>
                                    }
                                </td>

                                <td>
                                    {
                                        user.user_profile?.username
                                        || "-"
                                    }
                                </td>

                                <td>
                                    {
                                        user.user_profile?.goal
                                            ? <span className="pill pill-muted">{user.user_profile.goal}</span>
                                            : "-"
                                    }
                                </td>

                                <td>
                                    <Link
                                        to={`/users/${user.id}`}
                                    >
                                        <button className="btn btn-secondary btn-sm">View</button>
                                    </Link>
                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

                {users.length === 0 && (
                    <div className="table-empty">Aucun utilisateur enregistré</div>
                )}

            </div>

        </AdminLayout>
    );
}