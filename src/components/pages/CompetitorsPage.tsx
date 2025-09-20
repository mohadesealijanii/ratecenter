import { useEffect, useState } from "react";
import Table from "../modules/Table";
import { myCompetitor, getRateByCompetitor } from "../../services/services";
import { LuRefreshCw } from "react-icons/lu";
import ButtonLoader from "../modules/elements/ButtonLoader";
import toast from "react-hot-toast";

interface Competitor {
  id: number;
  competitorId: number;
  competitorName: string;
  userId: number;
  userFirstName: string;
  userLastName: string;
  userUserName: string;
  latestRate?: number;
}

function CompetitorsPage() {
  const [competitors, setCompetitors] = useState<Competitor[]>([]);
  const [loading, setLoading] = useState({
    page: false,
    buttonId: null as number | null, // track which row is loading
  });

  const fetchCompetitors = async () => {
    setLoading((prev) => ({ ...prev, page: true }));
    try {
      const res = await myCompetitor();
      setCompetitors(res.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading((prev) => ({ ...prev, page: false }));
    }
  };

  useEffect(() => {
    fetchCompetitors();
  }, []);

  const fetchRateForCompetitor = async (id: number) => {
    setLoading((prev) => ({ ...prev, buttonId: id }));
    try {
      const res = await getRateByCompetitor(id);
      if (res.isSuccess) {
        toast.success("Rate successfully updated!");
        setCompetitors((prev) =>
          prev.map((c) =>
            c.id === id ? { ...c, latestRate: res.data?.rate } : c
          )
        );
      } else {
        toast.error(res.error || "Failed to update rate");
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to update rate");
    } finally {
      setLoading((prev) => ({ ...prev, buttonId: null }));
    }
  };

  const columns = [
    { label: "Competitor Name" },
    { label: "User Name" },
    { label: "First Name" },
    { label: "Last Name" },
    { label: " " },
  ];

  const renderRow = (c: Competitor) => (
    <>
      <td className="p-3">{c.competitorName}</td>
      <td className="p-3">{c.userUserName}</td>
      <td className="p-3">{c.userFirstName}</td>
      <td className="p-3">{c.userLastName}</td>
      <td className="p-3">
        <button
          onClick={() => fetchRateForCompetitor(c.id)}
          className="flex items-center mx-auto gap-2 px-3 py-1 w-28 h-9 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition"
          disabled={loading.buttonId === c.id}
        >
          {loading.buttonId === c.id ? (
            <ButtonLoader />
          ) : (
            <>
              <LuRefreshCw /> Refresh
            </>
          )}
        </button>
      </td>
    </>
  );

  return (
    <Table
      data={competitors}
      columns={columns}
      title="Competitors"
      paginator={{ pageNumber: "1", pageSize: "10", molde: {} }}
      setPaginator={() => {}}
      totalData={competitors.length}
      loading={loading.page}
      renderRow={renderRow}
    />
  );
}

export default CompetitorsPage;
