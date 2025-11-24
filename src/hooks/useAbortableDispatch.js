import { useRef, useEffect } from "react";
import { useDispatch } from "react-redux";

export default function useAbortableDispatch(thunkAction) {
    const dispatch = useDispatch();

    const requestRef = useRef(null);

    const run = (...args) => {
        // Abort previous pending request
        if (requestRef.current?.abort) {
            requestRef.current.abort();
        }

        // Dispatch new thunk
        const promise = dispatch(thunkAction(...args));
        requestRef.current = promise;

        // After finished, clear ref
        promise.finally(() => {
            if (requestRef.current === promise) {
                requestRef.current = null;
            }
        });

        return promise;
    };

    const abort = () => {
        requestRef.current?.abort?.();
    };
    // Abort on component unmount
    useEffect(() => {
        return () => {
            requestRef.current?.abort?.();
        };
    }, []);

    return {
        run,
        abort
    };
}
