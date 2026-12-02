import FriendItem from './FriendItem';

function FriendList({ friends, onToggleFollow }) {
  return (
    <section className="friends-section">
      <h2 id="friends-heading">My Friends</h2>
      <p>Total friends: {friends.length}</p>

      <ul className="friend-list">
        {friends.map((friend) => (
          <FriendItem
            key={friend.id}
            friend={friend}
            onToggleFollow={onToggleFollow}
          />
        ))}
      </ul>
    </section>
  );
}

export default FriendList;
