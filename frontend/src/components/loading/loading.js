export function createLoading() {
    const $loader_block = document.createElement("div");
    $loader_block.className = "loader-block display-none";
    $loader_block.id = "loader-block";

    const loader = document.createElement("div");
    loader.className = "loader";

    $loader_block.append(loader);
    return $loader_block;
}

export const createLoader = ($container) => {
    const $loader = createLoading()
    $container.append($loader)
    return () => {
        $loader.classList.toggle("display-none")
    };
};
