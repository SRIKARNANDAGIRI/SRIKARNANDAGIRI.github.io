export default function SrikarProfileDashboard() {
  const profile = {
    name: "Srikar Nandagiri",
    role: "Student | Builder | AI & Startup Enthusiast",
    bio: "I am building my future through technology, research, and entrepreneurship. This dashboard is my personal website interface with my profile, goals, and daily schedule.",
    email: "srikar@example.com",
    location: "India",
    skills: ["C", "Python", "Flutter", "Machine Learning", "Problem Solving", "Business Ideas"],
    goals: [
      "Build strong AI/ML projects",
      "Create a standout portfolio for internships",
      "Grow startup ideas into real businesses",
    ],
  };

  const todaySchedule = [
    { time: "6:00 AM", task: "Wake up and morning routine" },
    { time: "7:00 AM", task: "Workout / walk" },
    { time: "8:00 AM", task: "Breakfast and planning" },
    { time: "9:00 AM", task: "College classes / study session" },
    { time: "1:00 PM", task: "Lunch break" },
    { time: "2:00 PM", task: "Project work / coding" },
    { time: "5:00 PM", task: "Skill building / revision" },
    { time: "7:00 PM", task: "Work on portfolio / startup ideas" },
    { time: "9:00 PM", task: "Dinner and light review" },
    { time: "10:30 PM", task: "Plan next day and sleep" },
  ];

  const calendarDays = [
    ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    ["", "", "1", "2", "3", "4", "5"],
    ["6", "7", "8", "9", "10", "11", "12"],
    ["13", "14", "15", "16", "17", "18", "19"],
    ["20", "21", "22", "23", "24", "25", "26"],
    ["27", "28", "29", "30", "31", "", ""],
  ];

  return (
    <div className="min-h-screen bg-slate-100 p-6 md:p-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 rounded-3xl bg-white p-8 shadow-lg">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-slate-500">
                Personal Dashboard
              </p>
              <h1 className="mt-2 text-4xl font-bold text-slate-900">{profile.name}</h1>
              <p className="mt-2 text-lg text-slate-600">{profile.role}</p>
              <p className="mt-4 max-w-3xl text-slate-600">{profile.bio}</p>
            </div>
            <div className="rounded-3xl bg-slate-900 px-6 py-5 text-white shadow-md">
              <p className="text-sm text-slate-300">Focus for today</p>
              <p className="mt-2 text-2xl font-semibold">Build. Learn. Improve.</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-1">
            <div className="rounded-3xl bg-white p-6 shadow-lg">
              <h2 className="text-2xl font-semibold text-slate-900">My Profile</h2>
              <div className="mt-5 flex items-center gap-4">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-slate-900 text-2xl font-bold text-white">
                  SN
                </div>
                <div>
                  <p className="text-lg font-semibold text-slate-900">{profile.name}</p>
                  <p className="text-sm text-slate-500">{profile.location}</p>
                  <p className="text-sm text-slate-500">{profile.email}</p>
                </div>
              </div>

              <div className="mt-6">
                <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">Skills</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {profile.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full bg-slate-200 px-3 py-1 text-sm font-medium text-slate-700"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">Goals</h3>
                <div className="mt-3 space-y-2">
                  {profile.goals.map((goal) => (
                    <div key={goal} className="rounded-2xl bg-slate-50 p-3 text-sm text-slate-700">
                      {goal}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-white p-6 shadow-lg">
              <h2 className="text-2xl font-semibold text-slate-900">Quick Links</h2>
              <div className="mt-4 space-y-3">
                <a href="#" className="block rounded-2xl bg-slate-900 px-4 py-3 text-white">
                  View Projects
                </a>
                <a href="#" className="block rounded-2xl bg-slate-200 px-4 py-3 text-slate-800">
                  Contact Me
                </a>
                <a href="#" className="block rounded-2xl bg-slate-200 px-4 py-3 text-slate-800">
                  GitHub Profile
                </a>
              </div>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-2">
            <div className="rounded-3xl bg-white p-6 shadow-lg">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-semibold text-slate-900">Calendar</h2>
                <p className="text-sm text-slate-500">Monthly View</p>
              </div>

              <div className="mt-6 grid grid-cols-7 gap-3 text-center">
                {calendarDays[0].map((day) => (
                  <div key={day} className="py-2 text-sm font-semibold text-slate-500">
                    {day}
                  </div>
                ))}

                {calendarDays.slice(1).flat().map((date, idx) => {
                  const isToday = date === "29";
                  return (
                    <div
                      key={idx}
                      className={`flex h-16 items-center justify-center rounded-2xl border text-sm font-medium ${
                        date
                          ? isToday
                            ? "border-slate-900 bg-slate-900 text-white"
                            : "border-slate-200 bg-slate-50 text-slate-700"
                          : "border-transparent bg-transparent"
                      }`}
                    >
                      {date}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="rounded-3xl bg-white p-6 shadow-lg">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-semibold text-slate-900">Daily Schedule</h2>
                <p className="text-sm text-slate-500">Planned routine</p>
              </div>

              <div className="mt-6 space-y-4">
                {todaySchedule.map((item) => (
                  <div
                    key={`${item.time}-${item.task}`}
                    className="flex flex-col gap-2 rounded-2xl border border-slate-200 bg-slate-50 p-4 md:flex-row md:items-center"
                  >
                    <div className="w-full text-sm font-semibold text-slate-900 md:w-32">
                      {item.time}
                    </div>
                    <div className="flex-1 text-slate-700">{item.task}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
