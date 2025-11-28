import { useEffect, useMemo, useState } from "react";

const Document = () => {
    const documents = [
        { id: 1, title: "Doc Title", description: "lorem impsum dolor sit amet" },
        { id: 2, title: "Doc Title", description: "lorem impsum dolor sit amet" },
        { id: 3, title: "Doc Title", description: "Approved" },
        { id: 4, title: "Doc Title", description: "Pending" },
        { id: 5, title: "Doc Title", description: "Approved" },
        { id: 6, title: "Doc Title", description: "Approved" },
        { id: 7, title: "Doc Title", description: "Approved" },
        { id: 8, title: "Doc Title", description: "Approved" },
        { id: 9, title: "Doc Title", description: "Approved" },
        { id: 10, title: "Doc Title", description: "Approved" },
    ];

    const [rows] = useState(documents);
    const [page, setPage] = useState(1);
    const pageSize = 6;
    const [sortKey, setSortKey] = useState(null);
    const [sortOrder, setSortOrder] = useState("asc");
    const [filter, setFilter] = useState("");

    const filteredSorted = useMemo(() => {
        let data = rows.filter(
            (r) =>
                r.title.toLowerCase().includes(filter.toLowerCase()) ||
                r.description.toLowerCase().includes(filter.toLowerCase())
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
        <div className="rounded lg:ml-6 p-4 bg-panel w-full">
            <div className="flex justify-between items-center">
                <h4 className="text-pink font-bold">Documents</h4>
                <div className="flex items-center gap-2">
                    <input
                        placeholder="Filter name/status"
                        value={filter}
                        onChange={(e) => { setFilter(e.target.value); setPage(1); }}
                        className="px-2 py-1 rounded bg-transparent border border-white/5 text-white w-full sm:w-auto"
                    />
                    <button className="p-1 rounded border border-[#00f0ff26] text-cyan hover:bg-[#00f0ff1a]">Upload</button>
                </div>
            </div>
            <div className="flex flex-col justify-between h-full">
                <table className="text-left text-white w-full">
                    <thead>
                        <tr>
                            <th className="py-2 cursor-pointer" onClick={() => toggleSort("name")}>Title</th>
                            <th className="py-2 cursor-pointer" onClick={() => toggleSort("age")}>Description</th>
                            <th className="py-2 cursor-pointer" onClick={() => toggleSort("status")}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {pageRows.map((r) => (
                            <tr key={r.id} className="border-t border-white/5">
                                <td className="py-3">{r.title}</td>
                                <td className="py-3">{r.description}</td>
                                <td className="flex py-2 gap-2 items-center">
                                    <button className="p-1 rounded border border-[#00f0ff26] text-red-600 hover:bg-[#00f0ff1a]">Delete</button>
                                    <button className="p-1 rounded border border-[#00f0ff26] text-cyan hover:bg-[#00f0ff1a]">Update</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <div className="flex gap-2 justify-end mb-6">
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
        </div>
    )
}

export default Document