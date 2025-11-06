/* @jsxImportSource react */
import * as React from 'react';
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Chip from '@mui/material/Chip';
import type { ChipProps } from '@mui/material/Chip';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import type { DonationItem } from '../types/donations';

export type DonationsTableProps = {
  donations: DonationItem[];
  title?: string;
  dense?: boolean;
  onRowClick?: (item: DonationItem) => void;
};

const currency = new Intl.NumberFormat('he-IL', { style: 'currency', currency: 'ILS' });

function formatSum(n: number | null | undefined): string {
  if (typeof n !== 'number') return '—';
  try {
    return currency.format(n);
  } catch {
    return String(n);
  }
}

function formatDate(d: string | null | undefined): string {
  if (!d) return '—';
  const dt = new Date(d);
  // If API already returns a pre-formatted (Hebrew) date, keep it
  if (isNaN(dt.getTime())) return d;
  return dt.toLocaleDateString('he-IL', { year: 'numeric', month: 'short', day: '2-digit' });
}

function statusColor(s?: string | null): ChipProps['color'] {
  const v = (s || '').toLowerCase();
  if (!v) return 'default';
  if (v.includes('אושר') || v.includes('approved')) return 'success';
  if (v.includes('ממתין') || v.includes('waiting') || v.includes('pending')) return 'warning';
  if (v.includes('בוטל') || v.includes('canceled') || v.includes('שגיאה') || v.includes('error') || v.includes('failed')) return 'error';
  return 'default';
}

export default function DonationsTable({ donations, title = 'Donations', dense = false, onRowClick }: DonationsTableProps) {
  const rowHover = Boolean(onRowClick);

  const monoFont = "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace";

  return (
    <Paper elevation={2} sx={{ overflow: 'hidden', borderRadius: 2 }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ p: 2 }}>
        <Box>
          <Typography variant="h6" fontWeight={700}>{title}</Typography>
          <Typography variant="body2" color="text.secondary">
            {donations?.length ?? 0} records
          </Typography>
        </Box>
      </Stack>
      <Divider />
      <TableContainer sx={{ maxHeight: 520 }}>
        <Table stickyHeader size={dense ? 'small' : 'medium'}>
          <TableHead>
            <TableRow>
              <TableCell>Donation ID</TableCell>
              <TableCell>Record ID</TableCell>
              <TableCell>Donor Name</TableCell>
              <TableCell align="right">Sum</TableCell>
              <TableCell>Date</TableCell>
              <TableCell>Payment</TableCell>
              <TableCell>Package</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Selected Cards</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {donations && donations.length > 0 ? (
              donations.map((d) => (
                <TableRow
                  hover={rowHover}
                  key={d.id}
                  onClick={() => onRowClick?.(d)}
                  sx={{ cursor: rowHover ? 'pointer' : 'default' }}
                >
                  <TableCell>{d.donationId}</TableCell>
                  <TableCell sx={{ fontFamily: monoFont, color: 'text.secondary', fontSize: 12 }}>
                    {d.id}
                  </TableCell>
                  <TableCell>{d.donationName || '—'}</TableCell>
                  <TableCell align="right">{formatSum(d.sum)}</TableCell>
                  <TableCell>{formatDate(d.date)}</TableCell>
                  <TableCell>{d.paymentMethod || '—'}</TableCell>
                  <TableCell>{d.package ?? '—'}</TableCell>
                  <TableCell>
                    <Chip size="small" label={d.status ?? '—'} color={statusColor(d.status)} variant={d.status ? 'filled' : 'outlined'} />
                  </TableCell>
                  <TableCell>{d.selectedCards || '—'}</TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={9} align="center" sx={{ py: 4, color: 'text.secondary' }}>
                  No donations to display
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
}
