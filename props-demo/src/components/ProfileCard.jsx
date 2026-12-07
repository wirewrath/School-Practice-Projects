function ProfileCard({ name, role, isFeatured }) {
  return (
    <div>
      <h3>{name}</h3>
      <p>{role}</p>
      {isFeatured && <p>Featured</p>} 
    </div>
  );
}

export default ProfileCard;