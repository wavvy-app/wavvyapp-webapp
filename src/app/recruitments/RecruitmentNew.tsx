import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { WavvyAPI } from '@/api/base/config';
import type { IRecruitment } from '@/api/core/recruitment';
import { RouteURL } from '@/routes/paths';

/** Creates a draft then opens Step 1 (job information). */
export default function RecruitmentNew() {
    const navigate = useNavigate();

    useEffect(() => {
        let cancelled = false;
        (async () => {
            try {
                const res = await WavvyAPI.recruitment.create();
                if (cancelled) return;
                if (res.error || !res.data) {
                    navigate(RouteURL.recruitments, { replace: true });
                    return;
                }
                const data = res.data as IRecruitment;
                navigate(RouteURL.recruitmentCreateJob(data.id), { replace: true });
            } catch {
                if (!cancelled) navigate(RouteURL.recruitments, { replace: true });
            }
        })();
        return () => {
            cancelled = true;
        };
    }, [navigate]);

    return (
        <div className="flex min-h-[40vh] items-center justify-center text-sm text-muted-foreground">
            Creating recruitment…
        </div>
    );
}
