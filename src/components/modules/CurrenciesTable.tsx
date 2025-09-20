import { useEffect, useState } from "react";
import Table from "./Table";
import InputField from "./elements/InputField";
import { baserCurrency, getRateFrom } from "../../services/services";
import { CgDollar } from "react-icons/cg";
import { BsCashCoin } from "react-icons/bs";

export interface Currency {
  rate(rate: any): unknown;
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

interface CurrencyState {
  allCurrencies: Currency[];
  filteredCurrencies: Currency[];
  sourceCurrencies: Currency[];
  selectedCurrency: Currency | null;
}

function CurrenciesTable() {
  const [paginator, setPaginator] = useState<Paginator>({
    pageNumber: "",
    pageSize: "",
    molde: {},
  });

  const [currencies, setCurrencies] = useState<CurrencyState>({
    allCurrencies: [],
    filteredCurrencies: [],
    sourceCurrencies: [],
    selectedCurrency: null,
  });

  const [totalCount, setTotalCount] = useState<number>(0);
  const [filterOn, setFilterOn] = useState(false);
  const [loading, setLoading] = useState<boolean>(false);

  // fetch base currencies list
  useEffect(() => {
    const fetchCurrencies = async () => {
      setLoading(true);
      try {
        const reqData = {
          pageNumber: paginator.pageNumber,
          pageSize: paginator.pageSize,
          molde: {},
        };
        const res = await baserCurrency(reqData);

        setCurrencies((prev) => ({
          ...prev,
          sourceCurrencies: res.data.data,
          selectedCurrency:
            prev.selectedCurrency ??
            res.data.data.find((c: Currency) => c.id === 1) ??
            null,
        }));
        setFilterOn(false)
        setTotalCount(res.data.resultCount);
      } catch (error) {
        console.error("Error fetching currencies:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchCurrencies();
  }, [paginator]);


  //the list of rates
  useEffect(() => {
    if (!currencies.selectedCurrency) return;

    const fetchRates = async () => {
      try {
        setLoading(true);
        const res = await getRateFrom(currencies.selectedCurrency.id);
        console.log("Rates for currency", currencies.selectedCurrency.id, res);
        setCurrencies((prev) => ({
          ...prev,
          allCurrencies: res.data,
          filteredCurrencies: res.data, 
        }));
        setFilterOn(false)
        setLoading(false);
      } catch (error) {
        console.error("Error fetching rates:", error);
      }
    };

    fetchRates();
  }, [currencies.selectedCurrency]);

  const handleFilterToggle = (value: boolean) => {
    setFilterOn(value);
    setCurrencies((prev) => ({
      ...prev,
      filteredCurrencies: value
        ? prev.allCurrencies.filter((c) => Number(c.rate) > 1)
        : prev.allCurrencies,
    }));
  };

  const columns = [
    { label: "Currency" },
    { label: "Rate" },
    { label: "Last Update" },
  ];

  const renderRow = (item: any) => (
    <>
      <td className="p-4">
        <div className="inline-block text-left">
          <div className="flex items-center gap-2">
            <span className="text-sun">
              <BsCashCoin size={20} />
            </span>
            <span>{item.currencyToIso}</span>
          </div>
        </div>
      </td>

      <td className="p-4">
        <p className="flex items-center  -ml-3">
          <span className="text-green-400 py-1">
            <CgDollar size={20} />
          </span>
          <span className="text-start">
            {item.rate !== undefined && item.rate !== null
              ? item.rate.toLocaleString("en-US", {
                  minimumFractionDigits: 4,
                  maximumFractionDigits: 4,
                })
              : "—"}
          </span>
        </p>
      </td>
      <td className="p-4 flex">
        <span>{item.lastTime}</span>
      </td>
    </>
  );

  const customHeaderContent = (
    <div className="flex mx-auto absolute right-5 -top-1 rounded-3xl p-4">
      <div className="flex items-center mr-5 border border-light-hover rounded-2xl  p-2">
        <InputField
          type="toggleSwitch"
          checked={filterOn}
          onChange={(e) => handleFilterToggle(e.value)}
          id="filterToggle"
          label={""}
        />
        <span className="ml-1 mb-1 text-sm font-extralight text-slate-600 ">
          Hide Zero Rates
        </span>
      </div>
      <div>
        <InputField
          type="searchableDropdown"
          id="sourceCurrency"
          label="Source Currency"
          value={currencies.selectedCurrency}
          options={currencies.sourceCurrencies}
          optionLabel="iso"
          onChange={(e) =>
            setCurrencies((prev) => ({ ...prev, selectedCurrency: e.value }))
          }
        />
      </div>
    </div>
  );

  return (
    <Table<Currency>
      data={currencies.filteredCurrencies}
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
