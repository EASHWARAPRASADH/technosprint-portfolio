declare module "splitting" {
    interface SplittingOptions {
        target?: Element;
        by?: string;
        key?: string;
    }

    interface SplittingResult {
        el: Element;
        words?: Element[];
        chars?: Element[];
    }

    function Splitting(options?: SplittingOptions): SplittingResult[];
    export default Splitting;
}

declare module "splitting/dist/splitting.css";
declare module "splitting/dist/splitting-cells.css";
