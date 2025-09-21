import { useEffect, useState } from "react";
import Table from "../modules/Table";
import DetailRow from "../modules/elements/DetailRow";
import { filterUser } from "../../services/services";
import { IoIosArrowDropdown, IoMdCheckmarkCircleOutline } from "react-icons/io";
import { RxCrossCircled } from "react-icons/rx";
import { AiOutlineDelete } from "react-icons/ai";
import { CiEdit } from "react-icons/ci";
import { IoAddOutline } from "react-icons/io5";

interface Users {
  id: string | number;
  firstName: string;
  lastName: string;
  userName: string;
  isActivated?: boolean;
}

function UsersPage() {
  const [users, setUsers] = useState<Users[]>([]);
  const [loading, setLoading] = useState(false);
  const [expandedRowId, setExpandedRowId] = useState<string | number | null>(
    null
  );

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await filterUser({});
      setUsers(res.data.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const columns = [
    { label: "First Name" },
    { label: "Last Name" },
    { label: "User Name" },
    { label: "Status" },
    { label: "Controls" },
  ];

  const renderRow = (u: Users) => (
    <>
      <tr key={u.id}>
        <td className="p-3">{u.firstName}</td>
        <td className="p-3">{u.lastName}</td>
        <td className="p-3">{u.userName}</td>
        <td className="p-3">
          {u.isActivated ? (
            <IoMdCheckmarkCircleOutline size={20} color="green" />
          ) : (
            <RxCrossCircled size={20} color="red" />
          )}
        </td>
        <td className="pl-6">
          <button
            onClick={() =>
              setExpandedRowId(expandedRowId === u.id ? null : u.id)
            }
          >
            <IoIosArrowDropdown size={25} color="#3772ff" />
          </button>
        </td>
      </tr>

      {expandedRowId === u.id && (
        <DetailRow
          colSpan={5}
          actions={
            <>
              <button className="w-20 p-1 flex justify-around bg-green-500 text-white rounded">
                <IoAddOutline size={20} />
                Add
              </button>
              <button className="w-20 p-1 flex justify-around bg-yellow-500 text-white rounded">
                <CiEdit size={20} />
                Edit
              </button>
              <button className="w-20 p-1 flex justify-around bg-red-500 text-white rounded">
                <AiOutlineDelete size={20} />
                Delete
              </button>
            </>
          }
        />
      )}
    </>
  );

  return (
    <Table
      data={users}
      columns={columns}
      title="Users"
      paginator={{ pageNumber: "1", pageSize: "10", molde: {} }}
      setPaginator={() => {}}
      totalData={users.length}
      loading={loading}
      renderRow={renderRow}
    />
  );
}

export default UsersPage;
