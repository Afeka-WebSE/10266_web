// src/pages/EmployeeProfile.tsx (STARTER) - Ex 2-3: one employee from the server
// Right now it searches the static array, like session 5.
import { Link, useNavigate, useParams } from 'react-router-dom';
import { INITIAL_EMPLOYEES } from '../employees.ts';

const EmployeeProfile = () => {
    const navigate = useNavigate();
    const { id } = useParams<{ id: string }>();   // always a string!

    // TODO (Ex 2-3): load the employee from the server instead:
    //   - State: employee (Employee | null), isLoading, error
    //   - useEffect with [id]: getEmployeeById(Number(id)) in an inner async function
    //   - the ignore flag: let ignore = false; ... return () => { ignore = true; };
    //     and every setState after the await only if (!ignore)   (slide: "מרוץ בקשות")
    //   - isLoading -> <p className="loading">...</p>
    //   - error     -> <div className="error-box"> with the SERVER's message
    //                  (try /employee/999 - you should see "Employee not found")
    const employee = INITIAL_EMPLOYEES.find((emp) => emp.id === Number(id));

    if (!employee) {
        return (
            <div className="profile">
                <h2>Employee #{id} not found</h2>
                <div className="card-actions">
                    <Link to="/directory" className="btn btn-primary">Back to Directory</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="profile">
            <div className="avatar">{employee.name.charAt(0)}</div>
            <h2>{employee.name}</h2>
            <p><strong>Role:</strong> {employee.role}</p>
            <p><strong>Department:</strong> {employee.department}</p>
            <p><strong>Email:</strong> {employee.email}</p>
            <div className="card-actions">
                <button type="button" className="btn btn-secondary" onClick={() => navigate(-1)}>
                    Back
                </button>
                <Link to={`/edit/${employee.id}`} className="btn btn-edit">Edit</Link>
            </div>
        </div>
    );
};

export default EmployeeProfile;
