// src/pages/Dashboard.tsx (STARTER) - Final exercise: three requests in parallel

// TODO (Final): the number of employees in each department.
//   1. State: counts, isLoading, error (+ reloadKey for "Try again")
//   2. useEffect with an inner async function:
//        const lists = await Promise.all(
//            DEPARTMENTS.map((dep) => getEmployees(/* the query of dep - URLSearchParams! */))
//        );
//      The three requests leave TOGETHER (session 2). One fails -> all fail -> catch.
//   3. A card per department + a card with the total (Derived State - reduce, session 5).
//      The classes are ready in portal.css: stats-grid, stat-card, stat-number, stat-label.
const Dashboard = () => (
    <>
        <h2>Dashboard</h2>
        <p className="empty-state">TODO (Final exercise)</p>
    </>
);

export default Dashboard;
