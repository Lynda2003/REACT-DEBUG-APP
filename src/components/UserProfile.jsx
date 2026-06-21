

function UserProfile({ nom, prénom, âge, email, avatarUrl }) {


  const handleAvatarClick = () => {
    openLightbox(avatarUrl);
  };

  return (
    <div className="component-card">
      <h2>Profil Utilisateur</h2>
      <div className="profile-container">
        <img
          src={avatarUrl || "https://via.placeholder.com/100"}
          alt="Avatar"
          className="avatar"
          onClick={handleAvatarClick} 
        />
        <div className="profile-info">
          {}
          <h3>{prénom} {nom}</h3>
          {}
          <p>Âge : {âge} ans</p>
          <p>Email : {email}</p>
          {}
          <p className={âge >= 18 ? "adult" : "minor"}>
            {âge >= 18 ? "Majeur" : "Mineur"}
          </p>
        </div>
      </div>
    </div>
  );
}

export default UserProfile;
