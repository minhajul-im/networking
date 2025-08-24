import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Phone, User, Calendar, House } from "lucide-react";
import { AddressType } from "@/types/address.type";
import { CopyButton } from "@/components/common/copy-button";
import { getCity } from "@/helper/helper";

interface Props {
  addresses: AddressType[];
}
export const UserAddressList = ({ addresses }: Props) => {
  return (
    <div className="w-full">
      <div className="space-y-2">
        {addresses?.map((address) => (
          <Card
            key={address.id}
            className="hover:shadow-md transition-shadow duration-200">
            <CardContent>
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <User className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      {address.fullName}
                    </h3>
                    <Badge variant="secondary" className="text-xs">
                      ID: {address.id}
                    </Badge>
                  </div>
                </div>
                <CopyButton
                  id={`Name: ${address.fullName} | Contact: ${
                    address.contact
                  } | Address: ${address?.address} | City: ${getCity(
                    address.city
                  )}`}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-2">
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-gray-500" />
                  <span className="text-gray-700">{address.contact}</span>
                </div>

                <div className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-gray-500" />
                  <span className="text-gray-700">{getCity(address.city)}</span>
                </div>
              </div>

              <div className="flex items-center gap-3 mb-2">
                <House className="w-4 h-4 text-gray-500" />
                <p className="text-gray-800 leading-relaxed">
                  {address.address}
                </p>
              </div>

              <div className="flex items-center gap-4 text-sm text-gray-500 pt-4 border-t border-gray-100">
                <div className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  <span>
                    Created: {new Date(address.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  <span>
                    Updated: {new Date(address.updatedAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {addresses?.length === 0 && (
        <div className="text-center py-12">
          <MapPin className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            No addresses found
          </h3>
          <p className="text-gray-500">
            Add your first address to get started.
          </p>
        </div>
      )}
    </div>
  );
};
