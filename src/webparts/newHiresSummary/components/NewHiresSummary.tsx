import * as React from 'react';
import styles from './NewHiresSummary.module.scss';
import type { INewHiresSummaryProps } from './INewHiresSummaryProps';

interface INewHire {
  Id: number;
  Title: string;
  Department: string;
  StartDate: string;
  Status: string;
}

const NewHiresSummary: React.FC<INewHiresSummaryProps> = (props): React.ReactElement => {

  const [hires, setHires] = React.useState<INewHire[]>([]);

  const fetchHires = async (): Promise<void> => {
    try {
      const items = await props.sp.web.lists.getByTitle("New Hires")
        .items
        .select("Id", "Title", "Department", "StartDate", "Status")
        .orderBy("StartDate", false)
        .top(5)();
      setHires(items);
    } catch (error) {
      console.error(error);
    }
  };

  React.useEffect(() => {
    fetchHires().catch(console.error);
  }, [props.sp]);

  return (
    <section className={styles.newHiresSummary}>
      <h2>Recent New Hires</h2>
      <ul>
        {hires.map(hire => (
          <li key={hire.Id}>
            <strong>{hire.Title}</strong> — {hire.Department} — {new Date(hire.StartDate).toLocaleDateString()} —
            <span style={{
              color: "orange"
            }}>
              {hire.Status}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default NewHiresSummary;
