import { Button, Dialog, DialogActions, DialogContent, DialogTitle, Typography } from '@mui/material';
import React from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
// mock
import { API_URL } from '../../api';
import showLoader from 'src/components/loader';

export const DeleteModal = ({ deleteModal, handleDeleteModal, deleteId, payments, setPayments }) => {
  // ** Function to delete single role
  const deletePayment = async (id) => {
    showLoader(true);
    await axios
      .delete(`${API_URL}/api/billings/${id}`)
      .then(
        (res) => {
          toast.success(res.data?.message || 'Payment deleted successfully.');
          setPayments(payments.filter(payment => payment._id !== deleteId));
          handleDeleteModal();
        }
      ).catch(err => {
        console.log(err);
        toast.error(res.data?.message || 'Payment delete failed.');
      }).finally(() => {
        showLoader(false);
      });
  };

  return (
    <Dialog open={deleteModal}>
      <DialogTitle>Delete Payment</DialogTitle>
      <DialogContent dividers>
        <Typography variant="subtitle1">Are you sure? </Typography>
        <Typography variant="subtitle1">Once deleted data cannot be recovered.</Typography>
      </DialogContent>

      <DialogActions>
        <Button
          variant="contained"
          type="submit"
          style={{ fontFamily: 'Open Sans', minWidth: '90px' }}
          onClick={() => {
            deletePayment(deleteId);
          }}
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
