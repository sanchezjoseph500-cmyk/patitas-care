import Badge from '../../components/Badge'
import Card from '../../components/Card'
import DataTable from '../../components/DataTable'
import usePageTitle from '../../hooks/usePageTitle'
import { AlertTriangleIcon, PackageIcon } from '../../components/icons'
import { inventory } from '../../data/inventory'

export default function Inventory() {
  usePageTitle('Inventario | Panel Patitas Care')

  const lowStockItems = inventory.filter((item) => item.stock < item.minStock)
  const outOfStockItems = inventory.filter((item) => item.stock === 0)
  const lowOnlyItems = lowStockItems.filter((item) => item.stock > 0)

  const columns = [
    {
      key: 'product',
      header: 'Producto',
      render: (item) => (
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary"
          >
            <PackageIcon className="h-4 w-4" />
          </span>
          <span className="font-medium text-ink">{item.name}</span>
        </div>
      ),
    },
    {
      key: 'category',
      header: 'Categoría',
      render: (item) => <span className="whitespace-nowrap">{item.category}</span>,
    },
    {
      key: 'stock',
      header: 'Stock disponible',
      render: (item) => {
        const isOut = item.stock === 0
        const isLow = item.stock > 0 && item.stock < item.minStock
        return (
          <span
            className={`whitespace-nowrap font-semibold ${
              isOut ? 'text-red-700' : isLow ? 'text-amber-700' : 'text-ink'
            }`}
          >
            {item.stock} {item.unit}
          </span>
        )
      },
    },
    {
      key: 'minStock',
      header: 'Mínimo',
      render: (item) => <span className="whitespace-nowrap">{item.minStock} {item.unit}</span>,
    },
    {
      key: 'price',
      header: 'Precio unitario',
      render: (item) => <span className="whitespace-nowrap font-medium">{item.price}</span>,
    },
    {
      key: 'status',
      header: 'Estado',
      render: (item) => {
        const isOut = item.stock === 0
        const isLow = item.stock < item.minStock

        if (isOut) {
          return <Badge tone="danger">Agotado</Badge>
        }

        if (isLow) {
          return <Badge tone="warning">Stock bajo</Badge>
        }

        return <Badge tone="success">Disponible</Badge>
      },
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium text-primary">Control de existencias</p>
        <h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          Inventario
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
          Revisa los productos de la clínica y detecta a tiempo los insumos que necesitan
          reposición.
        </p>
      </div>

      {lowStockItems.length > 0 && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-amber-700 sm:p-5"
        >
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-surface text-amber-700">
            <AlertTriangleIcon className="h-5 w-5" />
          </span>
          <div>
            <p className="font-display text-base font-bold">
              {lowStockItems.length} productos necesitan reposición
            </p>
            <p className="mt-1 text-sm leading-6">
              Hay {outOfStockItems.length} artículo{outOfStockItems.length === 1 ? '' : 's'}{' '}
              agotado{outOfStockItems.length === 1 ? '' : 's'} y {lowOnlyItems.length} con stock por
              debajo del mínimo. Revisa la columna de estado.
            </p>
          </div>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <Badge tone="neutral">
          {inventory.length} productos registrados
        </Badge>
        <Badge tone="warning">
          {lowStockItems.length} requieren reposición
        </Badge>
      </div>

      <DataTable
        columns={columns}
        rows={inventory}
        rowKey={(item) => item.id}
        caption="Inventario de productos de Patitas Care con existencias, stock mínimo, precio y estado."
        emptyMessage="No hay productos registrados en el inventario."
        minWidthClass="min-w-[56rem]"
      />

      <Card className="p-5">
        <p className="text-xs leading-5 text-muted">
          Los productos marcados como <strong className="font-semibold text-red-700">Stock bajo</strong>{' '}
          o <strong className="font-semibold text-red-700">Agotado</strong> están por debajo del
          mínimo definido para la operación de la clínica. Coordina su reposición con el área de
          compras.
        </p>
      </Card>
    </div>
  )
}
