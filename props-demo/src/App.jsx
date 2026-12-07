import ProfileCard from "./components/ProfileCard.jsx";

function App() {
  const profiles = [
    {
      name: "Ada Lovelace",
      role: "Programmer",
      isFeatured: false,
    },
    {
      name: "Grace Hopper",
      role: "Admiral and Computer Scientist",
      isFeatured: true,
    },
    {
  name: "Alan Turing",
  role: "Mathematician",
  isFeatured: false,
    },
  ];

  return (
    <div>
      <h1>Team Profiles</h1>
      {profiles.map((profile) => (
        <ProfileCard
          name={profile.name}
          role={profile.role}
          isFeatured={profile.isFeatured}
        />
      ))}
    </div>
  );
}

export default App;