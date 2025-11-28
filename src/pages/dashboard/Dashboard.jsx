import { useEffect, useMemo, useState } from "react";

const Dashboard = () => {
    const users = [
        { id: 1, name: "Danny", age: 15, status: "Pending" },
        { id: 2, name: "Jane", age: 24, status: "Approved" },
        { id: 3, name: "Sarah", age: 31, status: "Approved" },
        { id: 4, name: "Noah", age: 36, status: "Pending" },
        { id: 5, name: "Lina", age: 28, status: "Approved" },
    ];

    const [rows] = useState(users);
    const [page, setPage] = useState(1);
    const pageSize = 3;
    const [sortKey, setSortKey] = useState(null);
    const [sortOrder, setSortOrder] = useState("asc");
    const [filter, setFilter] = useState("");

    const filteredSorted = useMemo(() => {
        let data = rows.filter(
            (r) =>
                r.name.toLowerCase().includes(filter.toLowerCase()) ||
                r.status.toLowerCase().includes(filter.toLowerCase())
        );
        if (sortKey) {
            data = data.sort((a, b) => {
                if (a[sortKey] < b[sortKey]) return sortOrder === "asc" ? -1 : 1;
                if (a[sortKey] > b[sortKey]) return sortOrder === "asc" ? 1 : -1;
                return 0;
            });
        }
        return data;
    }, [rows, sortKey, sortOrder, filter]);

    const pageCount = Math.ceil(filteredSorted.length / pageSize) || 1;
    const pageRows = filteredSorted.slice((page - 1) * pageSize, page * pageSize);

    function toggleSort(key) {
        if (sortKey === key) setSortOrder((o) => (o === "asc" ? "desc" : "asc"));
        else {
            setSortKey(key);
            setSortOrder("asc");
        }
    }

    const [chartData, setChartData] = useState([
        { name: "T1", value: 30 },
        { name: "T2", value: 45 },
        { name: "T3", value: 28 },
        { name: "T4", value: 60 },
    ]);

    useEffect(() => {
        const id = setInterval(() => {
            setChartData((prev) => {
                const next = prev
                    .slice(1)
                    .concat({
                        name: `T${Math.floor(Math.random() * 100)}`,
                        value: Math.floor(Math.random() * 70) + 20,
                    });
                return next;
            });
        }, 3000);
        return () => clearInterval(id);
    }, []);

    return (
        <main className="max-w-[2900px] mx-auto lg:pl-6 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6 w-full">
                <div className="lg:col-span-2 rounded p-4 bg-panel shadow-lg w-full">
                    <div className="flex justify-between items-center mb-3">
                        <h3 className="text-cyan font-bold text-lg drop-shadow-[0_0_8px_#00f0ff]">Chart</h3>
                    </div>
                    <div className="h-32 flex items-end gap-2 w-full">
                        {chartData.map((d, i) => (
                            <div
                                key={i}
                                className="flex-1 rounded"
                                style={{
                                    height: `${d.value}px`,
                                    background: "linear-gradient(180deg,#ff4ecb,#ff7a4e)",
                                    boxShadow: "0 0 8px #ff4ecb",
                                }}
                                title={`${d.name}: ${d.value}`}
                            />
                        ))}
                    </div>
                </div>

                <div className="rounded p-4 bg-panel w-full">
                    <h3 className="text-pink font-bold drop-shadow-[0_0_8px_#ff4ecb]">Quick Actions</h3>
                    <div className="mt-3 flex flex-col gap-2 w-full">
                        <button className="py-2 rounded border border-[#00f0ff26] text-cyan hover:bg-[#00f0ff1a] transition w-full sm:w-auto">Generate Doc</button>
                        <button className="py-2 rounded border border-[#ff4ecb26] text-pink hover:bg-[#ff4ecb1a] transition w-full sm:w-auto">Predict</button>
                        <button className="py-2 rounded border border-[#ff7a4e1f] text-orange hover:bg-[#ff7a4e1a] transition w-full sm:w-auto">Export</button>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 w-full">
                <div className="lg:col-span-2 rounded p-4 bg-panel overflow-x-auto w-full">
                    <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-3 gap-2">
                        <h3 className="text-cyan drop-shadow-[0_0_8px_#00f0ff] font-bold">Interactive Table</h3>
                        <div className="flex items-center gap-2">
                            <input
                                placeholder="Filter name/status"
                                value={filter}
                                onChange={(e) => { setFilter(e.target.value); setPage(1); }}
                                className="px-2 py-1 rounded bg-transparent border border-white/5 text-white w-full sm:w-auto"
                            />
                            <button
                                onClick={() => { setFilter(""); setPage(1); }}
                                className="px-2 py-1 rounded bg-white/5 text-white hover:bg-white/10 transition"
                            >
                                Clear
                            </button>
                        </div>
                    </div>

                    <table className="w-full text-left text-white min-w-[400px]">
                        <thead>
                            <tr>
                                <th className="py-2 cursor-pointer" onClick={() => toggleSort("name")}>Name</th>
                                <th className="py-2 cursor-pointer" onClick={() => toggleSort("age")}>Age</th>
                                <th className="py-2 cursor-pointer" onClick={() => toggleSort("status")}>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {pageRows.map((r) => (
                                <tr key={r.id} className="border-t border-white/5">
                                    <td className="py-3">{r.name}</td>
                                    <td className="py-3">{r.age}</td>
                                    <td className="py-3">{r.status}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    <div className="mt-4 flex flex-wrap items-center gap-2 justify-end">
                        <button onClick={() => setPage((p) => Math.max(1, p - 1))} className="px-2 py-1 rounded bg-white/5 hover:bg-white/10 transition">&lt;</button>
                        {Array.from({ length: pageCount }).map((_, i) => (
                            <button
                                key={i}
                                onClick={() => setPage(i + 1)}
                                className={`px-3 py-1 rounded ${page === i + 1 ? "ring-2 ring-cyan" : ""}`}
                            >
                                {i + 1}
                            </button>
                        ))}
                        <button onClick={() => setPage((p) => Math.min(pageCount, p + 1))} className="px-2 py-1 rounded bg-white/5 hover:bg-white/10 transition">&gt;</button>
                    </div>
                </div>
                <div className="rounded p-4 bg-panel w-full">
                    <h3 className="text-cyan font-bold drop-shadow-[0_0_8px_#00f0ff]">KPIs</h3>
                    <div className="mt-3 flex flex-col gap-2 w-full">
                        <p className="py-2 border-b border-b-[#00f0ff26] text-white w-full sm:w-auto">Users: {users.length}</p>
                        <p className="py-2 border-b border-b-[#ff4ecb26] text-white w-full sm:w-auto">Active Sessions: 32</p>
                        <p className="py-2 border-b border-b-[#ff7a4e1f] text-white w-full sm:w-auto">Revenue: $1,000</p>
                        <p className="py-2 border-b border-b-[#ff7a4e1f] text-white w-full sm:w-auto">Complaints: 3 unsolved</p>
                        <p className="py-2 border-b border-b-[#ff7a4e1f] text-white w-full sm:w-auto">Verification Requests: 8 new</p>
                    </div>
                </div>
            </div>
        </main>
    );
};

export default Dashboard;
