import { LANGUAGE_TO_FLAG } from "../constants";
import { Link } from "lucide-react";

const FriendCard = () => {
  return (
    <div className="card bg-base-200 hover:shadow-md transition-shadow">
      <div className="card-body p-4">
        {/* User Info */}
        <div className="flex items-center gap-3 mb-3">
          <div className="avatar size-12">
            <img src={FriendCard.profilePic} alt={FriendCard.fullName} />
          </div>
          <h3 className="font-semibold truncate">{FriendCard.fullName}</h3>
        </div>

        <div className="flex flex-wrap gap-1.5 mb-3">
          <span className="badge badge-secondary text-xs">
            {getLanguageFlag(FriendCard.nativeLanguage)}
            Native: {FriendCard.nativeLanguage}
          </span>
          <span className="badge badge-outline text-xs">
            {getLanguageFlag(FriendCard.learningLanguage)}
            Learning: {FriendCard.learningLanguage}
          </span>
        </div>

        <Link to={`/chat/${FriendCard._id}`} className="btn btn-outline w-full">
          Chat
        </Link>
      </div>
    </div>
  );
};

export default FriendCard;

function getLanguageFlag(language) {
  if (!language) return null;

  const langLower = language.toLowerCase();
  const countryCode = LANGUAGE_TO_FLAG[langLower];

  if (countryCode) {
    return (
      <img
        src={`https://langcdn.com/24*18/${countryCode}.png`}
        alt={`${langLower} flag`}
        className="h-3 mr-1 inline-block"
      />
    );
  }

  return null;
}
