import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { File, FileText, Download, Image as ImageIcon } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

interface Attachment {
  name: string;
  url: string;
  type: string; // e.g., 'image/png', 'application/pdf', 'text/csv'
}

interface FilePreviewProps {
  /**
   * The attachment object to be previewed.
   */
  attachment: Attachment;
  /**
   * Optional class name for custom styling.
   */
  className?: string;
}

/**
 * A reusable component for rendering a preview of a file attachment.
 * Intelligently handles images vs. generic file types.
 */
export const FilePreview: React.FC<FilePreviewProps> = ({ attachment, className }) => {
  const { name, url, type } = attachment;

  const isImage = type.startsWith('image/');
  const isPdf = type === 'application/pdf';

  /**
   * Renders the appropriate icon based on the file type.
   */
  const renderIcon = () => {
    if (isImage) {
      return <ImageIcon className="w-8 h-8 text-blue-500" />;
    }
    if (isPdf) {
      return <FileText className="w-8 h-8 text-red-500" />;
    }
    return <File className="w-8 h-8 text-gray-500" />;
  };

  /**
   * RDisplays the file size (if available, placeholder for now).
   */
  const renderFileSize = () => {
    // In a real app, the 'attachment' object would include a 'size' in bytes
    return ' (1.2 MB)'; // Placeholder
  };

  return (
    <Card className={cn("w-full max-w-sm overflow-hidden", className)}>
      {isImage ? (
        // Image Preview
        <div className="relative">
          <img
            src={url}
            alt={name}
            className="w-full h-48 object-cover"
            onError={(e) => (e.currentTarget.src = 'https://placehold.co/600x400/gray/white?text=Image')}
          />
          <a
            href={url}
            download={name}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute top-2 right-2"
          >
            <Button size="icon" variant="secondary" className="h-8 w-8">
              <Download className="w-4 h-4" />
            </Button>
          </a>
        </div>
      ) : (
        // Generic File Preview
        <CardContent className="p-4">
          <div className="flex items-center space-x-4">
            <div className="flex-shrink-0">
              {renderIcon()}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-900 truncate">
                {name}
              </p>
              <p className="text-sm text-gray-500">
                {type}
                {renderFileSize()}
              </p>
            </div>
            <div className="flex-shrink-0">
              <a
                href={url}
                download={name}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="outline" size="icon">
                  <Download className="w-4 h-4" />
                </Button>
              </a>
            </div>
          </div>
        </CardContent>
      )}
    </Card>
  );
};

