import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import student from './data/student';

test('displays the student details, hobbies, and five friends', () => {
  render(<App />);

  expect(screen.getByRole('heading', { name: student.fullName })).toBeInTheDocument();
  expect(screen.getByText('Student Profile Card')).toBeInTheDocument();
  expect(screen.getByRole('img', { name: `${student.fullName}'s avatar` })).toBeInTheDocument();
  expect(screen.getByText(`Student ID: ${student.studentId}`)).toBeInTheDocument();
  expect(screen.getByRole('region', { name: 'Information' })).toHaveTextContent('Class: BL5_FER202');
  expect(screen.getByRole('region', { name: 'Information' })).toHaveTextContent('Subject: FER202');

  const hobbies = screen.getByRole('region', { name: 'Hobbies' });
  expect(within(hobbies).getAllByRole('listitem')).toHaveLength(3);
  ['music', 'pickleball', 'coding'].forEach((hobby) => {
    expect(within(hobbies).getByText(hobby)).toBeInTheDocument();
  });

  const friendsList = screen.getByRole('region', { name: 'My Friends' });
  expect(within(friendsList).getByText('Total friends: 5')).toBeInTheDocument();
  const friendRows = within(friendsList).getAllByRole('listitem');
  expect(friendRows).toHaveLength(5);
  expect(friendRows[0]).toHaveTextContent('Nguyen Minh Anh - 20 - Ha Noi');
  expect(friendRows[1]).toHaveTextContent('Tran Hoang Nam - 21 - Hai Phong');
  expect(friendRows[2]).toHaveTextContent('Le Thu Ha - 19 - Da Nang');
  expect(friendRows[3]).toHaveTextContent('Pham Duc Long - 22 - Hai Phong');
  expect(friendRows[4]).toHaveTextContent('Hoang Ngoc Mai - 20 - Can Tho');
});

test('switches the student offline and back online', () => {
  render(<App />);

  expect(screen.getByRole('status')).toHaveTextContent('Online');
  userEvent.click(screen.getByRole('button', { name: 'Switch to Offline' }));
  expect(screen.getAllByText('Offline', { exact: true })).toHaveLength(2);
  expect(screen.getByRole('status')).toHaveTextContent('Offline');
  expect(screen.getByRole('status')).toHaveTextContent('Student is not available now.');

  userEvent.click(screen.getByRole('button', { name: 'Switch to Online' }));
  expect(screen.getAllByText('Online', { exact: true })).toHaveLength(2);
  expect(screen.getByRole('status')).toHaveTextContent('Online');
  expect(screen.getByRole('status')).toHaveTextContent('Student is available now.');
});

test('follows and unfollows friends independently of each other and student status', () => {
  render(<App />);

  userEvent.click(screen.getByRole('button', { name: 'Follow Nguyen Minh Anh' }));
  expect(screen.getByRole('button', { name: 'Unfollow Nguyen Minh Anh' })).toHaveAttribute('aria-pressed', 'true');

  userEvent.click(screen.getByRole('button', { name: 'Unfollow Tran Hoang Nam' }));
  expect(screen.getByRole('button', { name: 'Follow Tran Hoang Nam' })).toHaveAttribute('aria-pressed', 'false');
  expect(screen.getByRole('button', { name: 'Unfollow Nguyen Minh Anh' })).toHaveAttribute('aria-pressed', 'true');
  expect(screen.getByRole('button', { name: 'Follow Le Thu Ha' })).toHaveAttribute('aria-pressed', 'false');
  expect(screen.getByRole('button', { name: 'Unfollow Pham Duc Long' })).toHaveAttribute('aria-pressed', 'true');
  expect(screen.getByRole('button', { name: 'Follow Hoang Ngoc Mai' })).toHaveAttribute('aria-pressed', 'false');

  userEvent.click(screen.getByRole('button', { name: 'Switch to Offline' }));
  expect(screen.getByRole('button', { name: 'Unfollow Nguyen Minh Anh' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Follow Tran Hoang Nam' })).toBeInTheDocument();

  userEvent.click(screen.getByRole('button', { name: 'Unfollow Nguyen Minh Anh' }));
  expect(screen.getByRole('button', { name: 'Follow Nguyen Minh Anh' })).toHaveAttribute('aria-pressed', 'false');
  expect(screen.getByRole('status')).toHaveTextContent('Offline');
  expect(screen.getByText('Total friends: 5')).toBeInTheDocument();
});
