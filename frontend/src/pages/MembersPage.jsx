import { useEffect, useState } from "react";
import Card from "../components/Card/Card";
import Spinner from "../components/Spinner/Spinner";
import EmptyState from "../components/EmptyState/EmptyState";
import ErrorMessage from "../components/ErrorMessage/ErrorMessage";
import { getMembers } from "../api/members";
import "./MembersPage.css";

function MemberCard({ member }) {
  return (
    <Card>
      <div className="member-card">
        {member.photo ? (
          <img
            className="member-photo"
            src={member.photo}
            alt={member.name}
          />
        ) : (
          <div className="member-photo member-photo-placeholder">
            {member.name.charAt(0)}
          </div>
        )}
        <h3 className="member-name">{member.name}</h3>
        <p className="member-title">{member.title}</p>
        {member.bio && <p className="member-bio">{member.bio}</p>}
      </div>
    </Card>
  );
}

function MembersPage() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        setLoading(true);
        const data = await getMembers();
        if (!cancelled) {
          setMembers(Array.isArray(data) ? data : []);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) return <Spinner />;
  if (error) return <ErrorMessage message="خطا در بارگذاری اعضا" />;
  if (members.length === 0) {
    return <EmptyState message="عضوی برای نمایش وجود ندارد" />;
  }

  const boardMembers = members.filter((m) => m.is_board);
  const regularMembers = members.filter((m) => !m.is_board);

  return (
    <main className="members-page" dir="rtl">
      <h1 className="members-heading">اعضا</h1>

      {boardMembers.length > 0 && (
        <section className="members-section">
          <h2 className="members-section-title">هیئت مدیره</h2>
          <div className="members-grid">
            {boardMembers.map((m) => (
              <MemberCard key={m.id} member={m} />
            ))}
          </div>
        </section>
      )}

      {regularMembers.length > 0 && (
        <section className="members-section">
          <h2 className="members-section-title">اعضا</h2>
          <div className="members-grid">
            {regularMembers.map((m) => (
              <MemberCard key={m.id} member={m} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}

export default MembersPage;