export function LoadingSkeleton() {
    return (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 animate-pulse">
            {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="bg-surface p-5 rounded-xl border border-border h-48 flex flex-col justify-between">
                    <div>
                        <div className="h-5 bg-border rounded-md w-3/4 mb-3"></div>
                        <div className="h-3 bg-border rounded-md w-1/2 mb-4"></div>
                        <div className="flex gap-2">
                            <div className="h-4 bg-border rounded-full w-12"></div>
                            <div className="h-4 bg-border rounded-full w-16"></div>
                        </div>
                    </div>
                    <div className="flex gap-2 justify-end mt-4">
                        <div className="h-8 bg-border rounded-md w-8"></div>
                        <div className="h-8 bg-border rounded-md w-8"></div>
                    </div>
                </div>
            ))}
        </div>
    );
}
