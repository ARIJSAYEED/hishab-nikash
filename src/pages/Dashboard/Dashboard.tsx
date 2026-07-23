import axios from "axios";
import { useEffect, useState } from "react";

interface Spend {
  title: string;
  cost: number;
}

const Dashboard = () => {
  const [spends, setSpends] = useState<Spend[]>([]);

  const fetchSpends = () => {
    axios
      .get("http://localhost:3000/")
      .then((res) => {
        setSpends(res.data);
      })
      .catch((err) => console.log(err));
  };

  const handleInsert = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const target = e.target as typeof e.target & {
      title: { value: string };
      cost: { value: string };
    };

    const title = target.title.value;
    const cost = target.cost.value;

    const newSpend = {
      title: title,
      cost: cost,
    };

    axios
      .post("http://localhost:3000", newSpend)
      .then((res) => {
        console.log(res.data);
        fetchSpends(); // refresh the list after a successful insert
        target.reset(); // optional: clears the form
      })
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    fetchSpends();
  }, []);

  return (
    <div className="min-h-screen bg-base-200 p-6 md:p-10">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-base-content/60 mt-1">Add your daily spendings</p>
        </div>

        <div className="flex flex-col md:flex-row gap-6">
          <div className="w-full md:w-1/2">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">Recent Spends</h2>
              <span className="badge badge-neutral badge-lg">
                Total: ${spends.reduce((sum, s) => sum + Number(s.cost), 0)}
              </span>
            </div>

            <div className="flex flex-col gap-3">
              {spends.length === 0 && (
                <div className="text-center py-10 text-base-content/40 border border-dashed rounded-box">
                  No spends added yet
                </div>
              )}

              {spends.map((spend, i) => (
                <div
                  key={i}
                  className="card card-border bg-base-100 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="card-body p-4 flex-row items-center justify-between">
                    <span className="font-medium">{spend.title}</span>
                    <span className="badge badge-primary badge-lg text-black">
                      ${spend.cost}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="w-full md:w-1/2 flex justify-center">
            <form onSubmit={handleInsert} className="w-full max-w-sm">
              <div className="card bg-base-100 shadow-xl border">
                <div className="card-body">
                  <h2 className="card-title mb-2">New Expense</h2>
                  <fieldset className="fieldset gap-2">
                    <label className="label">Title</label>
                    <input
                      className="input input-bordered w-full"
                      type="text"
                      name="title"
                      placeholder="e.g. Groceries"
                      required
                    />
                    <label className="label">Cost</label>
                    <input
                      className="input input-bordered w-full"
                      type="number"
                      name="cost"
                      placeholder="0.00"
                      required
                    />
                    <button className="btn btn-primary mt-3 w-full text-black">
                      Insert
                    </button>
                  </fieldset>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
