import { Button, Dialog, DialogActions, DialogContent, DialogTitle, Typography } from '@mui/material';
import React from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
// mock
import { API_URL } from '../../api';
import Cookies from 'universal-cookie';
const cookies = new Cookies();
export const DeleteModal = ({ deleteModal, handleDeleteModal, deleteId, setContacts, contacts}) => {
  // ** Function to delete single role
  const deleteContact = async () => {
    await axios
      .delete(`${API_URL}/api/contacts/${deleteId}`)
      .then((res) => {
        setContacts(contacts.filter(contact => res.data.indexOf(id => contact._id === id) < 0))
        handleDeleteModal()
      }
      ).catch(err => {
        console.log(err);
        toast.error(err.response?.data?.message || 'Contact Delete failed.')
      });
  };

  return (
    <Dialog open={deleteModal}>
      <DialogTitle>Delete Contact</DialogTitle>
      <DialogContent dividers>
        <Typography variant="subtitle1">Are you sure? </Typography>
        <Typography variant="subtitle1">Once deleted data cannot be recovered.</Typography>
      </DialogContent>

      <DialogActions>
        <Button
          variant="contained"
          type="submit"
          style={{ fontFamily: 'Open Sans', minWidth: '90px' }}
          onClick={deleteContact}
        >
          Confirm
        </Button>
        <Button
          variant="contained"
          type="submit"
          style={{ fontFamily: 'Open Sans', minWidth: '90px' }}
          onClick={handleDeleteModal}
        >
          Cancel
        </Button>
      </DialogActions>
    </Dialog>
  );
};
