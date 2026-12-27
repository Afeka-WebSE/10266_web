// src/demos/QueryStringDemo.tsx - DEMO for slide 19 (instructor only): URLSearchParams
// The same filter, built in two ways. For "R&D" the template string sends
// department=R&D -> the server reads department "R" (and a parameter named "D").
import { useEffect, useState } from 'react';
import { DEPARTMENTS } from '../types.ts';
import { getEmployees } from '../api/employeesApi.ts';

interface Result {
    query: string;
    count: number;
}

const QueryStringDemo = () => {
    const [department, setDepartment] = useState('R&D');
    const [results, setResults] = useState<Result[]>([]);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let ignore = false;
        const queries = [
            `department=${department}`,                        // WRONG: not encoded
            new URLSearchParams({ department }).toString(),    // RIGHT: R%26D
        ];

        const load = async () => {
            try {
                setError(null);
                const lists = await Promise.all(queries.map((q) => getEmployees(q)));
                if (!ignore) setResults(queries.map((q, i) => ({ query: q, count: lists[i].length })));
            } catch (err) {
                if (!ignore) setError(err instanceof Error ? err.message : 'Network error');
            }
        };
        load();

        return () => {
            ignore = true;
        };
    }, [department]);

    return (
        <>
            <h2>Demo: Query String</h2>
            <div className="toolbar">
                <select value={department} onChange={(e) => setDepartment(e.target.value)}>
                    {DEPARTMENTS.map((dep) => (
                        <option key={dep} value={dep}>{dep}</option>
                    ))}
                </select>
            </div>
            {error && <div className="error-box"><p>{error}</p></div>}
            <div className="stats-grid">
                {results.map((r, i) => (
                    <div key={r.query} className="stat-card">
                        <div className="stat-label">{i === 0 ? 'Template string' : 'URLSearchParams'}</div>
                        <code>?{r.query}</code>
                        <div className="stat-number">{r.count}</div>
                        <div className="stat-label">employees</div>
                    </div>
                ))}
            </div>
        </>
    );
};

export default QueryStringDemo;
