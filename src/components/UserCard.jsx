export default function UserCard({ theme }) {
    const isDark = theme === "dark";

    return (
        // Adding dynamic background and text color classes
        <div className={`min-vh-100 ${isDark ? "bg-dark text-white" : "bg-light text-dark"}`}>
            <div className={`container d-flex flex-column align-items-center p-4 ${isDark ? "bg-dark text-white" : "bg-light text-dark"}`}>
                <h1>User Card</h1>
                <div id="user-card-row" className={`p-3 border rounded ${isDark ? "border-secondary" : ""}`}>
                    <img className="user-photo rounded-circle mb-3" src="https://randomuser.me/api/portraits/men/32.jpg" alt="UserPhoto" />
                    <div>
                        <h4 className="text-center">John Doe</h4>
                        <p>Role: Software Engineer</p>
                        <p>Company: Tech Solutions Inc.</p>
                        <p>Location: New York, USA</p>
                    </div>
                </div>
            </div>
        </div>
    );
}