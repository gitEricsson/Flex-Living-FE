import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface DashboardStatsProps {
  stats: {
    totalReviews: number;
    averageRating: number;
    totalApprovedReviews: number;
    totalPendingReviews: number;
  };
  selectedListingId?: string;
  propertyName?: string;
  onViewProperty?: (listingId: string) => void;
}

export default function DashboardStats({
  stats,
  selectedListingId,
  propertyName,
  onViewProperty,
}: DashboardStatsProps) {
  const title = propertyName || 'All Properties';

  return (
    <div className="grid gap-4 pr-8 pl-8 md:grid-cols-2 lg:grid-cols-4 mb-8">
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Total Reviews
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats?.totalReviews || 0}</div>
          <p className="text-xs text-muted-foreground mt-1 mb-2">{title}</p>
          {selectedListingId && onViewProperty && (
            <button
              onClick={() => onViewProperty(selectedListingId)}
              className="text-sm text-primary hover:underline"
            >
              View Property Page
            </button>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Average Rating
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {stats?.averageRating?.toFixed(1) || '—'}★
          </div>
          <p className="text-xs text-muted-foreground mt-1">Out of 5</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Approved Reviews
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {stats?.totalApprovedReviews || 0}
          </div>
          <p className="text-xs text-muted-foreground mt-1">{title}</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Pending Reviews
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {stats?.totalPendingReviews || 0}
          </div>
          <p className="text-xs text-muted-foreground mt-1">{title}</p>
        </CardContent>
      </Card>
    </div>
  );
}
