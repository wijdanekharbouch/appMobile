// import { Link } from "react-router-dom";

// export default function Sidebar() {
//   return (
//     <div
//       style={{
//         width: "250px",
//         background: "#1f2937",
//         color: "white",
//         minHeight: "100vh",
//         padding: "20px"
//       }}
//     >
//       <h2>Sehtifit Admin</h2>

//       <ul style={{ listStyle: "none", padding: 0 }}>

//         <li>
//           <Link to="/" style={linkStyle}>
//             Dashboard
//           </Link>
//         </li>

//         <li>
//           <Link to="/foods" style={linkStyle}>
//             Foods
//           </Link>
//         </li>

//         <li>
//           <Link to="/workouts" style={linkStyle}>
//             Workout Plans
//           </Link>
//         </li>

//         <li>
//           <Link to="/exercises" style={linkStyle}>
//             Exercises
//           </Link>
//         </li>

//         <li>
//           <Link
//             to="/workout-plan-exercises"
//             style={linkStyle}
//           >
//             Workout Plan Exercises
//           </Link>
//         </li>

//         <li>
//           <Link
//             to="/meal-plans"
//             style={linkStyle}
//           >
//             meal Plan 
//           </Link>
//         </li>


//         <li>
//           <Link
//             to="/meal-plan-foods"
//             style={linkStyle}
//           >
//             meal Plan food
//           </Link>
//         </li>


//         <li>
//           <Link
//             to="/recommended-recipes"
//             style={linkStyle}
//           >
//             recommended_recipes
//           </Link>
//         </li>

//         <li>
//           <Link
//             to="/users"
//             style={linkStyle}
//           >
//             users
//           </Link>
//         </li>

//       </ul>
//     </div>
//   );
// }

// const linkStyle = {
//   color: "white",
//   textDecoration: "none",
//   display: "block",
//   padding: "10px 0"
// };



import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="sidebar">

      <div className="sidebar-brand">
        <div className="sidebar-brand-icon">S</div>
        <h2>Sehtifit Admin</h2>
      </div>

      <ul>

        <li>
          <Link to="/" className="sidebar-link">
            <span className="sidebar-link-dot" />
            Dashboard
          </Link>
        </li>

        <li>
          <Link to="/foods" className="sidebar-link">
            <span className="sidebar-link-dot" />
            Foods
          </Link>
        </li>

        <li>
          <Link to="/workouts" className="sidebar-link">
            <span className="sidebar-link-dot" />
            Workout Plans
          </Link>
        </li>

        <li>
          <Link to="/exercises" className="sidebar-link">
            <span className="sidebar-link-dot" />
            Exercises
          </Link>
        </li>

        <li>
          <Link
            to="/workout-plan-exercises"
            className="sidebar-link"
          >
            <span className="sidebar-link-dot" />
            Workout Plan Exercises
          </Link>
        </li>

        <li>
          <Link
            to="/meal-plans"
            className="sidebar-link"
          >
            <span className="sidebar-link-dot" />
            meal Plan
          </Link>
        </li>


        <li>
          <Link
            to="/meal-plan-foods"
            className="sidebar-link"
          >
            <span className="sidebar-link-dot" />
            meal Plan food
          </Link>
        </li>


        <li>
          <Link
            to="/recommended-recipes"
            className="sidebar-link"
          >
            <span className="sidebar-link-dot" />
            recommended_recipes
          </Link>
        </li>

        <li>
          <Link
            to="/users"
            className="sidebar-link"
          >
            <span className="sidebar-link-dot" />
            users
          </Link>
        </li>

      </ul>
    </div>
  );
}