// src/demos/DemosPage.tsx - the list of the lecture demos (instructor only)
import { Link } from 'react-router-dom';

const DemosPage = () => (
    <>
        <h2>Session 9 - Demos</h2>
        <div className="employee-grid">
            <article className="employee-card">
                <h3>Race Condition</h3>
                <p>Slides 17-18: a slow answer arrives last - with and without ignore</p>
                <Link to="/demos/race" className="btn btn-primary">Open</Link>
            </article>
            <article className="employee-card">
                <h3>Query String</h3>
                <p>Slide 19: department=R&amp;D with a template string vs URLSearchParams</p>
                <Link to="/demos/query" className="btn btn-primary">Open</Link>
            </article>
            <article className="employee-card">
                <h3>CORS</h3>
                <p>Slides 6-7: in employees-server run npm run demo-nocors, then open the Directory</p>
                <Link to="/directory" className="btn btn-primary">Directory</Link>
            </article>
        </div>
    </>
);

export default DemosPage;
