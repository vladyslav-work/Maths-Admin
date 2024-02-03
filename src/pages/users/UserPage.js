import { Helmet } from 'react-helmet-async';
import { useEffect, useMemo, useState } from 'react';
import { sentenceCase } from 'change-case';
// @mui
import {
  Card,
  Table,
  Stack,
  Avatar,
  Checkbox,
  Popover,
  TableRow,
  MenuItem,
  TableBody,
  TableCell,
  Container,
  IconButton,
  Typography,
  TableContainer,
  TablePagination,
  Button,
} from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
// components
import axios from 'axios';

import Label from '../../components/label';
import Iconify from '../../components/iconify';
import Scrollbar from '../../components/scrollbar';
// sections
import { UserListHead } from '../../sections/@dashboard/user';
import { API_URL } from '../../api';
import { DeleteModal } from './DeleteModal';
import { toast } from 'react-toastify';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProfiles, fetchUsers } from 'src/store/data/dataAsyncThunks';
import { setProfiles } from 'src/store/data/dataReducer';
// ----------------------------------------------------------------------

const TABLE_HEAD = [
  { id: 'name', label: 'Name', alignRight: false },
  { id: 'email', label: 'Email', alignRight: false },
  { id: 'status', label: 'Status', alignRight: false },
  { id: 'payment', label: 'Payment', alignRight: false },
  { id: 'actions', label: 'Actions', alignRight: true },
];

// ----------------------------------------------------------------------

export default function Users() {
  const [open, setOpen] = useState(null);
  const [page, setPage] = useState(0);
  const [order, setOrder] = useState('asc');
  const [selected, setSelected] = useState([]);
  const [orderBy, setOrderBy] = useState('name');
  const [rowsPerPage, setRowsPerPage] = useState(25);
  const [currentId, setCurrentId] = useState(null);
  const [deleteModal, setDeleteModal] = useState(false);
  const [deleteId, setDeleteId] = useState();
  const [currentUser, setCurrentUser] = useState({});
  const [currentProfile, setCurrentProfile] = useState({});

  const { users, profiles } = useSelector((state) => state.data);

  useEffect(() => {
    setCurrentUser(users.find((user) => user._id === currentId) || {});
    setCurrentProfile(profiles.find((profile) => profile.user === currentId) || {});
  }, [currentId]);

  const usersOnPage = useMemo(
    () => users.slice(page * rowsPerPage, (page + 1) * rowsPerPage),
    [page, rowsPerPage, users]
  );

  const displayData = usersOnPage
    .map((user) => {
      const { _id, firstName, lastName, email, status, billedAt, isGuest } = user;
      const name = `${firstName} ${lastName}`;
      const payment = billedAt ? new Date(billedAt).toLocaleDateString('en-GB') : 'Not Paid';
      const profileIndex = profiles.findIndex((teacher) => teacher.user === _id);
      let profile = '',
        profileColor = '',
        hasProfile = false;
      if (status < 1) {
        profile = 'Pending';
        profileColor = 'primary';
      } else if (status > 1) {
        profile = 'Disabled';
        profileColor = 'error';
      } else if (isGuest) {
        profile = 'Parent/Student';
        profileColor = 'info';
      } else {
        if (profileIndex < 0) {
          profile = 'No profile';
          profileColor = 'warning';
        } else {
          hasProfile = true;
          if (profiles[profileIndex].status < 0) {
            profile = 'Draft';
            profileColor = 'default';
          } else if (profiles[profileIndex].status === 0) {
            profile = 'Submitted';
            profileColor = 'secondary';
          } else if (profiles[profileIndex].status === 1) {
            profile = 'Approved';
            profileColor = 'success';
          } else if (profiles[profileIndex].status === 2) {
            profile = 'Not activated';
            profileColor = 'error';
          }
        }
      }
      return {
        _id,
        name,
        payment,
        profile,
        email,
        profileColor,
        hasProfile,
      };
    })
    .sort((a, b) => {
      const aValue = a[orderBy];
      const bValue = b[orderBy];
      return order === 'asc' ? (aValue > bValue ? -1 : 1) : aValue < bValue ? -1 : 1;
    });

  const handleDeleteModal = (id) => {
    deleteId ? setDeleteId() : setDeleteId(id);
    setDeleteModal(!deleteModal);
  };

  const navigate = useNavigate();

  const handleRequestSort = (event, property) => {
    console.log(property);
    const isAsc = orderBy === property && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(property);
  };

  const handleSelectAllClick = (event) => {
    if (event.target.checked) {
      const newSelected = users.map((n) => n._id);
      setSelected(newSelected);
      return;
    }
    setSelected([]);
  };

  const handleClick = (event, userId) => {
    event.stopPropagation();
    const selectedIndex = selected.indexOf(userId);

    if (selectedIndex < 0) {
      // Add the userId to the selected array
      setSelected((prevSelected) => [...prevSelected, userId]);
    } else {
      // Remove the userId from the selected array
      setSelected((prevSelected) => prevSelected.filter((id) => id !== userId));
    }
  };

  const handleOpenMenu = (event, userId) => {
    setOpen(event.currentTarget);
    setCurrentId(userId);
  };

  const handleChangeRowsPerPage = (event) => {
    setPage(0);
    setRowsPerPage(parseInt(event.target.value, 10));
  };

  const emptyRows = page > 0 ? Math.max(0, (1 + page) * rowsPerPage - users.length) : 0;

  const createNew = (e) => {
    e.preventDefault();
    navigate('/user/new');
  };

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchUsers());
    dispatch(fetchProfiles());
  }, [dispatch]);

  const handleActivate = async () => {
    if (currentProfile.status === 1) {
      try {
        await axios.post(`${API_URL}/api/teachers/deactivate`, { userId: currentId });
        setCurrentProfile({ ...currentProfile, status: 2 });
        const profileIndex = profiles.findIndex((profile) => profile.user === currentId);
        if (profileIndex < 0) return;
        let newProfile = { ...profiles[profileIndex] };
        newProfile.status = 2;
        let newProfiles = [...profiles];
        newProfiles.splice(profileIndex, 1, newProfile);
        dispatch(setProfiles(newProfiles));
      } catch (error) {
        console.log(error);
        toast.error(error.response?.data?.message || 'Deactivating user failed.');
      }
    } else {
      try {
        await axios.post(`${API_URL}/api/teachers/activate`, { userId: currentId });
        setCurrentProfile({ ...currentProfile, status: 1 });
        const profileIndex = profiles.findIndex((profile) => profile.user === currentId);
        if (profileIndex < 0) return;
        let newProfile = { ...profiles[profileIndex] };
        newProfile.status = 1;
        let newProfiles = [...profiles];
        newProfiles.splice(profileIndex, 1, newProfile);
        dispatch(setProfiles(newProfiles));
      } catch (error) {
        console.log(error);
        toast.error(error.response?.data?.message || 'Activating user failed.');
      }
    }
  };

  return (
    <>
      <Helmet>
        <title>Users | Maths Teacher</title>
      </Helmet>

      <Container>
        <Stack direction="row" alignItems="center" justifyContent="space-between" mb={5}>
          <Typography variant="h4" gutterBottom sx={{ fontFamily: 'Open Sans', fontWeight: '600' }}>
            Users
          </Typography>
          <Button
            onClick={(e) => createNew(e)}
            variant="contained"
            style={{ padding: '8px 22px', borderRadius: '35px', fontFamily: 'Open Sans', fontWeight: '500' }}
            startIcon={<Iconify icon="eva:plus-fill" />}
          >
            Add a New User
          </Button>
        </Stack>

        <Card sx={{ borderRadius: '12px' }}>
          <Scrollbar>
            <TableContainer sx={{ overflow: 'visible' }}>
              <Table>
                <UserListHead
                  order={order}
                  orderBy={orderBy}
                  headLabel={TABLE_HEAD}
                  rowCount={users.length}
                  numSelected={selected.length}
                  onRequestSort={handleRequestSort}
                  onSelectAllClick={handleSelectAllClick}
                />
                <TableBody>
                  {Array.isArray(displayData) &&
                    displayData?.map((user, index) => {
                      const { _id, name, email, status, payment, profile, profileColor } = user;
                      const selectedUser = selected.findIndex((selectedId) => selectedId === _id) > -1;

                      return (
                        <TableRow hover key={index} tabIndex={-1} role="checkbox" selected={selectedUser}>
                          <TableCell padding="checkbox">
                            <Checkbox checked={selectedUser} onChange={(event) => handleClick(event, _id)} />
                          </TableCell>
                          <TableCell component="th" scope="row" padding="none">
                            <Stack direction="row" alignItems="center" spacing={2}>
                              <Typography
                                variant="subtitle2"
                                sx={{ fontFamily: 'Open Sans', fontWeight: '600' }}
                                noWrap
                              >
                                {name}
                              </Typography>
                            </Stack>
                          </TableCell>
                          <TableCell align="left" sx={{ fontFamily: 'Open Sans' }}>
                            {email}
                          </TableCell>
                          <TableCell align="left" sx={{ fontFamily: 'Open Sans' }}>
                            <Label color={profileColor} sx={{ fontFamily: 'Open Sans' }}>
                              {profile}
                            </Label>
                          </TableCell>
                          <TableCell align="left" sx={{ fontFamily: 'Open Sans' }}>
                            {payment}
                          </TableCell>
                          <TableCell align="right">
                            <IconButton size="large" color="inherit" onClick={(e) => handleOpenMenu(e, _id)}>
                              <Iconify icon={'eva:more-vertical-fill'} />
                            </IconButton>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  {displayData.length === 0 && (
                    <TableRow style={{ height: 53 * emptyRows }}>
                      <TableCell colSpan={7} style={{ textAlign: 'center' }}>
                        <em>No User</em>
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          </Scrollbar>
          <Popover
            open={Boolean(open)}
            anchorEl={open}
            onClose={() => setOpen(null)}
            anchorOrigin={{ vertical: 'top', horizontal: 'left' }}
            transformOrigin={{ vertical: 'top', horizontal: 'right' }}
            PaperProps={{
              sx: {
                p: 1,
                width: 160,
                '& .MuiMenuItem-root': {
                  px: 1,
                  typography: 'body2',
                  borderRadius: 0.75,
                },
              },
            }}
            onClick={() => setOpen(null)}
          >
            <Link to={`/user/${currentId}`}>
              <MenuItem sx={{ fontFamily: 'Open Sans' }}>
                <Iconify icon={'eva:person-fill'} sx={{ mr: 2 }} />
                Edit User
              </MenuItem>
            </Link>
            {currentUser.isGuest || (
              <>
                <Link to={`/user/profile/${currentId}`}>
                  <MenuItem sx={{ fontFamily: 'Open Sans' }}>
                    <Iconify icon={'eva:edit-fill'} sx={{ mr: 2 }} />
                    {displayData.find((user) => user._id === currentId)?.hasProfile ? 'Edit' : 'Create'} Profile
                  </MenuItem>
                </Link>
                <MenuItem onClick={() => handleActivate(currentId)} sx={{ fontFamily: 'Open Sans' }}>
                  <Iconify icon={'eva:checkmark-outline'} sx={{ mr: 2 }} />
                  {currentProfile.status !== 1 ? 'Activate' : 'Deactivate'}
                </MenuItem>
              </>
            )}

            <MenuItem
              onClick={() => handleDeleteModal(currentId)}
              sx={{ color: 'error.main', fontFamily: 'Open Sans' }}
            >
              <Iconify icon={'eva:trash-2-outline'} sx={{ mr: 2 }} />
              Delete
            </MenuItem>
          </Popover>

          <TablePagination
            rowsPerPageOptions={[5, 10, 25]}
            component="div"
            count={users?.length}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={(_, newPage) => setPage(newPage)}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
        </Card>
        <DeleteModal deleteModal={deleteModal} handleDeleteModal={handleDeleteModal} deleteId={deleteId} />
      </Container>
    </>
  );
}
