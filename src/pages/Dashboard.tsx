/* @jsxImportSource react */
import * as React from 'react';
import { useState, useCallback } from 'react';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Alert from '@mui/material/Alert';
import Divider from '@mui/material/Divider';
import DonationsTable from '../components/DonationsTable';
import type { DonationItem } from '../types/donations';
import { DonationsApi } from '../api/donations';

export default function Dashboard() {
  const [studentId, setStudentId] = useState<string>('');
  const [donations, setDonations] = useState<DonationItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchDonations = useCallback(async () => {
    if (!studentId.trim()) {
      setError('Please enter a student ID');
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const data = await DonationsApi.getStudentDonations(studentId.trim());
      setDonations(data as DonationItem[]);
    } catch (e: any) {
      setError(e?.message ?? 'Failed to fetch donations');
      setDonations([]);
    } finally {
      setLoading(false);
    }
  }, [studentId]);

  const onSubmit: React.FormEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();
    fetchDonations();
  };

  return (
    <Stack spacing={3} sx={{ maxWidth: 1100, mx: 'auto', p: 2 }}>
      <Paper elevation={2} sx={{ p: 2, borderRadius: 2 }}>
        <Typography variant="h6" fontWeight={700} gutterBottom>
          Search Student Donations
        </Typography>
        <form onSubmit={onSubmit}>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} alignItems={{ sm: 'center' }}>
            <TextField
              label="Student ID"
              placeholder="Enter student ID"
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
              size="small"
              sx={{ minWidth: 260 }}
            />
            <Button type="submit" variant="contained" onClick={fetchDonations} disabled={loading}>
              {loading ? 'Loading…' : 'Fetch Donations'}
            </Button>
          </Stack>
        </form>
        {error && (
          <Alert severity="error" sx={{ mt: 2 }}>
            {error}
          </Alert>
        )}
      </Paper>

      <Divider />

      <DonationsTable donations={donations} title="Student Donations" />
    </Stack>
  );
}

