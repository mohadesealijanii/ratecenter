import { ReactNode } from "react";

interface DetailRowProps {
  colSpan: number; // how many table columns to span
  actions?: ReactNode; // buttons like Add/Edit/Delete
  children?: ReactNode; // custom content if needed
}

export default function DetailRow({ colSpan, actions, children }: DetailRowProps) {
  return (
    <tr className="bg-gray-50">
      <td colSpan={colSpan} className="p-3">
        <div className="flex gap-4 items-center">
          {actions}
          {children}
        </div>
      </td>
    </tr>
  );
}
