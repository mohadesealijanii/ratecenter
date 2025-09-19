import { useEffect, useState } from "react";
import Table from "./Table";
import InputField from "./InputField";
import { baserCurrency, getRateFrom } from "../../services/services";
import { CgDollar } from "react-icons/cg";
import { BsCashCoin } from "react-icons/bs";

export interface Currency {
  id: number;
  name: string | null;
  symbol: string | null;
  iso: string;
  price?: number;
  change?: string;
  lastUpdate?: string;
}

interface Paginator {
  pageNumber: string;
  pageSize: string;
  molde: Record<string, any>;
}

function CurrenciesTable() {
  const [paginator, setPaginator] = useState<Paginator>({
    pageNumber: "",
    pageSize: "",
    molde: {
      // name: "",
    },
  });

  const [currencies, setCurrencies] = useState<Currency[]>([]);
  const [sourceCurrencies, setSourceCurrencies] = useState<Currency[]>([]);
  const [selectedCurrency, setSelectedCurrency] = useState<Currency | null>(null);
  const [totalCount, setTotalCount] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);



  // fetch currencies list
  useEffect(() => {
    const fetchCurrencies = async () => {
      setLoading(true);
      try {
        const reqData = {
          pageNumber: paginator.pageNumber,
          pageSize: paginator.pageSize,
          molde: {
          },
        };

        const res = await baserCurrency(reqData);


        setSourceCurrencies(res.data.data);
        setTotalCount(res.data.resultCount);

        if (!selectedCurrency) {
          const defaultCurrency = res.data.data.find((c: Currency) => c.id === 1);
          if (defaultCurrency) {
            setSelectedCurrency(defaultCurrency);
          }
        }
      } catch (error) {
        console.error("Error fetching currencies:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchCurrencies();
  }, [paginator]);

  useEffect(() => {
    if (!selectedCurrency) return;

    const fetchRates = async () => {
      try {
        setLoading(true)
        const res = await getRateFrom(selectedCurrency.id);
        console.log("Rates for currency", selectedCurrency.id, res);
        setCurrencies(res.data)
        setLoading(false)
      } catch (error) {
        console.error("Error fetching rates:", error);
      }
    };

    fetchRates();
  }, [selectedCurrency]);

  const columns = [
    { label: "From (Name)" },
    { label: "Rate" },
    { label: "Last Update" },
  ];

  const renderRow = (item: any) => (
    <>
      <td className="p-4">
        <p className="flex items-center justify-center">
          <span className="text-sun p-1"><BsCashCoin size={20} />
          </span>
          <span>{item.currencyToIso}</span></p>
      </td>

      <td className="p-4">
        <p className="flex items-center justify-center">
          <span className="text-green-400 py-1"><CgDollar size={20} />
          </span>
          <span>{item.rate?.toFixed(4) ?? "—"}</span>
        </p>
      </td>
      <td className="p-4 flex justify-center">
        <span>{item.lastTime}</span>
      </td>
    </>
  );


  const customHeaderContent = (
    <div className="mx-auto absolute right-5 w-50 -top-1 rounded-3xl p-4">
      <InputField
        type="searchableDropdown"
        id="sourceCurrency"
        // showClear
        label="Source Currency"
        value={selectedCurrency}
        options={sourceCurrencies}
        optionLabel="iso"
        onChange={(e) => {
          setSelectedCurrency(e.value);
          console.log("Selected:", e.value);
        }}
      />
    </div>
  );

  return (
    <Table<Currency>
      data={currencies}
      columns={columns}
      title="Currency List"
      paginator={paginator}
      setPaginator={setPaginator}
      totalData={totalCount}
      loading={loading}
      renderRow={renderRow}
      customHeaderContent={customHeaderContent}
    />
  );
}

export default CurrenciesTable;
