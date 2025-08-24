import { CopyButton } from "@/components/common/copy-button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { getCity } from "@/helper/helper";
import { AddressType } from "@/types/address.type";
import { Calendar, House, MapPin, Phone, User } from "lucide-react";

export const OrderUserInfo = ({ user }: { user: AddressType }) => {
  return (
    <Card className="hover:shadow-md transition-shadow duration-200">
      <CardContent>
        <div className="flex items-start justify-between mb-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
              <User className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">
                {user.fullName}
              </h3>
              <Badge variant="secondary" className="text-xs">
                ID: {user.id}
              </Badge>
            </div>
          </div>
          <CopyButton
            id={`Name: ${user.fullName} | Contact: ${user.contact} | Address: ${
              user?.address
            } | City: ${getCity(user.city)}`}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-2">
          <div className="flex items-center gap-3">
            <Phone className="w-4 h-4 text-gray-500" />
            <span className="text-gray-700">{user.contact}</span>
          </div>

          <div className="flex items-center gap-3">
            <MapPin className="w-4 h-4 text-gray-500" />
            <span className="text-gray-700">{getCity(user.city)}</span>
          </div>
        </div>

        <div className="flex items-center gap-3 mb-2">
          <House className="w-4 h-4 text-gray-500" />
          <p className="text-gray-800 leading-relaxed">{user.address}</p>
        </div>

        <div className="flex items-center gap-4 text-sm text-gray-500 pt-4 border-t border-gray-100">
          <div className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            <span>
              Created: {new Date(user.createdAt).toLocaleDateString()}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            <span>
              Updated: {new Date(user.updatedAt).toLocaleDateString()}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
