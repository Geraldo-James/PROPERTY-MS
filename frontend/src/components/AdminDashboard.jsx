function AdminDashboard() {
    return (
        <main className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
            <h1 className="text-3xl font-bold text-gray-800">
                Admin Dashboard
            </h1>

            <p className="mt-3 text-gray-600">
                Welcome to the PropertyMS Administration Panel.
            </p>

            <p className="mt-2 text-green-600 font-semibold">
                Admin authentication and routing successful!
            </p>
        </main>
    );
}

export default AdminDashboard;