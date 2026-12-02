function FriendItem({ friend, onToggleFollow }) {
  return (
    <li className="friend-item">
      <p>
        <strong>{friend.name}</strong> - {friend.age} - {friend.address}
      </p>
      <button
        className="follow-button"
        type="button"
        onClick={() => onToggleFollow(friend.id)}
      >
        {friend.isFollowing ? 'Unfollow' : 'Follow'}
      </button>
    </li>
  );
}

export default FriendItem;
