// src/demos/RaceDemo.tsx - DEMO for slides 17-18 (instructor only): the race condition
// Employee 101 answers SLOWLY (2 s), employee 102 answers FAST (0.3 s).
// Click 101 and then 102 quickly. Without the ignore flag, the screen shows 101
// while 102 is selected. With the flag, the old answer is ignored.
import { useEffect, useState } from 'react';
import type { Employee } from '../types.ts';
import { getEmployeeById } from '../api/employeesApi.ts';

// The delay function of session 2 (Exercise 2)
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
const DELAYS: Record<number, number> = { 101: 2000, 102: 300 };

const RaceDemo = () => {
    const [selectedId, setSelectedId] = useState<number | null>(null);
    const [useIgnore, setUseIgnore] = useState(false);
    const [employee, setEmployee] = useState<Employee | null>(null);
    const [log, setLog] = useState<string[]>([]);

    useEffect(() => {
        if (selectedId === null) return;
        let ignore = false;

        const loadEmployee = async () => {
            setLog((prev) => [...prev, `request ${selectedId} sent`]);
            await delay(DELAYS[selectedId]);                 // a "slow network"
            const data = await getEmployeeById(selectedId);
            if (useIgnore && ignore) {
                setLog((prev) => [...prev, `answer ${selectedId} arrived - IGNORED`]);
                return;
            }
            setLog((prev) => [...prev, `answer ${selectedId} arrived - setEmployee(${data.name})`]);
            setEmployee(data);
        };
        loadEmployee();

        return () => {
            ignore = true;
        };
    }, [selectedId, useIgnore]);

    const isWrong = employee !== null && selectedId !== null && employee.id !== selectedId;

    const handleReset = () => {
        setSelectedId(null);
        setEmployee(null);
        setLog([]);
    };

    return (
        <>
            <h2>Demo: Race Condition</h2>
            <div className="toolbar">
                <button type="button" className="btn btn-primary" onClick={() => setSelectedId(101)}>
                    Employee 101 (slow)
                </button>
                <button type="button" className="btn btn-primary" onClick={() => setSelectedId(102)}>
                    Employee 102 (fast)
                </button>
                <label>
                    <input type="checkbox" checked={useIgnore} onChange={(e) => setUseIgnore(e.target.checked)} />
                    {' '}use the ignore flag
                </label>
                <button type="button" className="btn btn-secondary" onClick={handleReset}>Reset</button>
            </div>

            <p><strong>Selected:</strong> {selectedId ?? '-'}</p>
            <p className={isWrong ? 'error-box' : ''}>
                <strong>On screen:</strong> {employee ? `${employee.name} (#${employee.id})` : '-'}
                {isWrong && ' - WRONG EMPLOYEE!'}
            </p>

            <ol className="demo-log">
                {log.map((line, i) => (
                    <li key={i}>{line}</li>
                ))}
            </ol>
        </>
    );
};

export default RaceDemo;
