import React from 'react';
import { useDeviceType } from '../hooks/useDeviceType';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';

/**
 * DeviceInfo - Component to display current device information
 * 
 * This component demonstrates the device detection system by showing
 * real-time device characteristics and context information.
 */
export const DeviceInfo: React.FC = () => {
  const device = useDeviceType();

  const getDeviceColor = (deviceType: string) => {
    switch (deviceType) {
      case 'mobile': return 'bg-blue-100 text-blue-800';
      case 'tablet': return 'bg-green-100 text-green-800';
      case 'desktop': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTouchStatus = () => {
    return device.supportsTouch() ? 'Yes' : 'No';
  };

  const getScreenSize = () => {
    if (device.screenWidth < 480) return 'Small';
    if (device.screenWidth < 768) return 'Medium';
    if (device.screenWidth < 1024) return 'Large';
    return 'Extra Large';
  };

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          Device Information
          <Badge className={getDeviceColor(device.deviceType)}>
            {device.deviceType.toUpperCase()}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="font-medium text-gray-600">Device Type:</span>
            <p className="text-gray-900">{device.deviceType}</p>
          </div>
          <div>
            <span className="font-medium text-gray-600">Screen Size:</span>
            <p className="text-gray-900">{getScreenSize()}</p>
          </div>
          <div>
            <span className="font-medium text-gray-600">Dimensions:</span>
            <p className="text-gray-900">{device.screenWidth} × {device.screenHeight}</p>
          </div>
          <div>
            <span className="font-medium text-gray-600">Touch Support:</span>
            <p className="text-gray-900">{getTouchStatus()}</p>
          </div>
        </div>
        
        <div className="pt-4 border-t">
          <h4 className="font-medium text-gray-600 mb-2">Breakpoints:</h4>
          <div className="text-sm space-y-1">
            <div className="flex justify-between">
              <span>Mobile:</span>
              <span>&lt; {device.getBreakpoint('mobile')}px</span>
            </div>
            <div className="flex justify-between">
              <span>Tablet:</span>
              <span>{device.getBreakpoint('mobile')}px - {device.getBreakpoint('tablet')}px</span>
            </div>
            <div className="flex justify-between">
              <span>Desktop:</span>
              <span>&gt; {device.getBreakpoint('tablet')}px</span>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t">
          <h4 className="font-medium text-gray-600 mb-2">User Agent:</h4>
          <p className="text-xs text-gray-500 break-all">
            {device.userAgent}
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default DeviceInfo;
