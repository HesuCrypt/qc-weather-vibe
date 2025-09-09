import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { 
  ExternalLink, 
  MapPin, 
  Facebook, 
  Globe, 
  GraduationCap,
  Calendar,
  Clock
} from 'lucide-react';

const localLinks = [
  {
    title: 'Quezon City Government',
    url: 'https://www.facebook.com/QuezonCityGov',
    description: 'Official QC Government Page',
    icon: Facebook,
    color: 'text-blue-600'
  },
  {
    title: 'MMDA Official',
    url: 'https://www.facebook.com/MMDA',
    description: 'Metro Manila Development Authority',
    icon: Facebook,
    color: 'text-blue-600'
  },
  {
    title: 'DepEd QC',
    url: 'https://depedqc.ph/',
    description: 'Department of Education QC',
    icon: GraduationCap,
    color: 'text-green-600'
  }
];

const upcomingEvents = [
  {
    title: 'New Year\'s Day',
    date: 'January 1, 2024',
    type: 'National Holiday'
  },
  {
    title: 'Chinese New Year',
    date: 'February 10, 2024',
    type: 'Special Holiday'
  },
  {
    title: 'People Power Anniversary',
    date: 'February 25, 2024',
    type: 'National Holiday'
  }
];

interface LocalSidebarProps {
  className?: string;
}

export function LocalSidebar({ className = "" }: LocalSidebarProps) {
  const handleLinkClick = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className={`w-80 space-y-6 ${className}`}
    >
      {/* Location Header */}
      <Card className="border-l-4 border-l-primary">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg">
            <MapPin className="h-5 w-5 text-primary" />
            Quezon City Hub
          </CardTitle>
        </CardHeader>
      </Card>

      {/* Quick Links */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Globe className="h-4 w-4" />
            Quick Links
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {localLinks.map((link, index) => (
            <Button
              key={index}
              variant="ghost"
              className="w-full justify-start p-3 h-auto text-left hover:bg-accent/50 transition-all duration-200"
              onClick={() => handleLinkClick(link.url)}
            >
              <link.icon className={`h-4 w-4 mr-3 ${link.color} shrink-0`} />
              <div className="flex-1 min-w-0">
                <div className="font-medium truncate">{link.title}</div>
                <div className="text-xs text-muted-foreground truncate">
                  {link.description}
                </div>
              </div>
              <ExternalLink className="h-3 w-3 ml-2 opacity-50 shrink-0" />
            </Button>
          ))}
        </CardContent>
      </Card>

      {/* Upcoming Events */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Calendar className="h-4 w-4" />
            Upcoming Events
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {upcomingEvents.map((event, index) => (
            <div key={index}>
              <div className="flex items-start gap-3">
                <Clock className="h-4 w-4 mt-1 text-muted-foreground shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-sm">{event.title}</div>
                  <div className="text-xs text-muted-foreground">{event.date}</div>
                  <div className="text-xs text-primary font-medium">{event.type}</div>
                </div>
              </div>
              {index < upcomingEvents.length - 1 && (
                <Separator className="mt-3" />
              )}
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <Card className="bg-gradient-to-br from-primary/5 to-primary/10">
        <CardContent className="pt-6">
          <div className="text-center space-y-2">
            <div className="text-2xl font-bold text-primary">2.96M</div>
            <div className="text-sm text-muted-foreground">Population</div>
            <Separator className="my-3" />
            <div className="text-lg font-semibold">Quezon City</div>
            <div className="text-xs text-muted-foreground">
              Most populous city in the Philippines
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}