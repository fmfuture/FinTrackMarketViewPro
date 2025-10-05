import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface Trade {
  id: string;
  ticket: string;
  openTime: string;
  type: string;
  size: string;
  item: string;
  openPrice: string;
  closePrice: string;
  profitLoss: string;
  pips: string;
}

interface TradeTableProps {
  trades: Trade[];
}

export function TradeTable({ trades }: TradeTableProps) {
  return (
    <div className="rounded-md border overflow-hidden" data-testid="table-trades">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Ticket</TableHead>
              <TableHead>Open Time</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Size</TableHead>
              <TableHead>Instrument</TableHead>
              <TableHead>Open Price</TableHead>
              <TableHead>Close Price</TableHead>
              <TableHead>Pips</TableHead>
              <TableHead className="text-right">P/L</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {trades.length === 0 ? (
              <TableRow>
                <TableCell colSpan={9} className="text-center text-muted-foreground">
                  No trades recorded yet
                </TableCell>
              </TableRow>
            ) : (
              trades.map((trade) => {
                const isProfit = parseFloat(trade.profitLoss) >= 0;
                return (
                  <TableRow key={trade.id} data-testid={`row-trade-${trade.id}`}>
                    <TableCell className="font-mono" data-testid={`cell-ticket-${trade.id}`}>{trade.ticket}</TableCell>
                    <TableCell className="font-mono text-sm" data-testid={`cell-time-${trade.id}`}>{trade.openTime}</TableCell>
                    <TableCell>
                      <Badge variant={trade.type === "Buy" ? "default" : "secondary"} data-testid={`badge-type-${trade.id}`}>
                        {trade.type}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-mono" data-testid={`cell-size-${trade.id}`}>{trade.size}</TableCell>
                    <TableCell className="font-semibold" data-testid={`cell-item-${trade.id}`}>{trade.item}</TableCell>
                    <TableCell className="font-mono" data-testid={`cell-open-${trade.id}`}>{trade.openPrice}</TableCell>
                    <TableCell className="font-mono" data-testid={`cell-close-${trade.id}`}>{trade.closePrice}</TableCell>
                    <TableCell className="font-mono" data-testid={`cell-pips-${trade.id}`}>{trade.pips}</TableCell>
                    <TableCell className={cn("text-right font-mono font-semibold", isProfit ? "text-chart-2" : "text-chart-3")} data-testid={`cell-pl-${trade.id}`}>
                      {isProfit ? "+" : ""}{trade.profitLoss}
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
