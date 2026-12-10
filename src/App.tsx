import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

const tools = ['VS Code', 'Git/GitHub', 'Figma', 'Postman'] as const

const registrationSchema = z.object({
  fullName: z.string().trim().min(3, 'Nama santri minimal 3 karakter.'),
  nis: z.number({ error: 'NIS wajib diisi.' }).int('NIS harus berupa angka bulat.').min(100, 'NIS minimal 100.'),
  age: z.number({ error: 'Umur wajib diisi.' }).int('Umur harus berupa angka bulat.').min(15, 'Umur minimal 15 tahun.').max(20, 'Umur maksimal 20 tahun.'),
  gender: z.enum(['Laki-laki', 'Perempuan', '']).refine(
    (value): value is 'Laki-laki' | 'Perempuan' => value !== '',
    'Pilih jenis kelamin.',
  ),
  certification: z.enum(['Frontend Web', 'Backend API', 'UI/UX Design', '']).refine(
    (value): value is 'Frontend Web' | 'Backend API' | 'UI/UX Design' => value !== '',
    'Pilih bidang sertifikasi.',
  ),
  selectedTools: z.array(z.enum(tools)).min(1, 'Pilih minimal satu tools.'),
  rulesAccepted: z.boolean().refine((value) => value, 'Persetujuan tata tertib wajib dicentang.'),
})

type RegistrationInput = z.input<typeof registrationSchema>
type RegistrationValues = z.output<typeof registrationSchema>

const defaultValues: RegistrationInput = {
  fullName: '',
  nis: Number.NaN,
  age: Number.NaN,
  gender: '',
  certification: '',
  selectedTools: [],
  rulesAccepted: false,
}

function ErrorMessage({ children }: { children?: string }) {
  if (!children) return null
  return <p className="mt-1 text-xs text-red-600">{children}</p>
}

export default function App() {
  const [submitted, setSubmitted] = useState<RegistrationValues | null>(null)
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<RegistrationInput, unknown, RegistrationValues>({
    resolver: zodResolver(registrationSchema),
    mode: 'onChange',
    defaultValues,
  })

  const onSubmit = (values: RegistrationValues) => {
    setSubmitted(values)
  }

  return (
    <main className="min-h-screen bg-white px-4 py-8 text-[#222] sm:py-12">
      <div className="mx-auto w-full max-w-[420px]">
        <section className="rounded-lg border border-[#dedede] bg-white p-5 shadow-sm sm:p-6">
          <h1 className="mb-5 text-center text-lg font-bold text-[#222]">
            Pendaftaran Uji Sertifikasi IT Santri
          </h1>

          <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-3">
            <div>
              <label htmlFor="fullName" className="form-label">Nama Lengkap</label>
              <input
                id="fullName"
                placeholder="Masukkan nama lengkap"
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                className="form-control"
                {...register('fullName')}
              />
              <div id="fullName-error"><ErrorMessage>{errors.fullName?.message}</ErrorMessage></div>
            </div>

            <div>
              <label htmlFor="nis" className="form-label">NIS</label>
              <input
                id="nis"
                type="number"
                inputMode="numeric"
                placeholder="minimal 100"
                aria-invalid={Boolean(errors.nis)}
                aria-describedby={errors.nis ? 'nis-error' : undefined}
                className="form-control"
                {...register('nis', { valueAsNumber: true })}
              />
              <div id="nis-error"><ErrorMessage>{errors.nis?.message}</ErrorMessage></div>
            </div>

            <div>
              <label htmlFor="age" className="form-label">Umur</label>
              <input
                id="age"
                type="number"
                inputMode="numeric"
                placeholder="Wajib diisi, rentang 15 sampai 20 tahun."
                aria-invalid={Boolean(errors.age)}
                aria-describedby={errors.age ? 'age-error' : undefined}
                className="form-control"
                {...register('age', { valueAsNumber: true })}
              />
              <div id="age-error"><ErrorMessage>{errors.age?.message}</ErrorMessage></div>
            </div>

            <fieldset>
              <legend className="form-label">Jenis Kelamin</legend>
              <div className="mt-1 flex gap-5">
                {(['Laki-laki', 'Perempuan'] as const).map((gender) => (
                  <label key={gender} className="inline-flex cursor-pointer items-center gap-1.5 text-xs">
                    <input type="radio" value={gender} className="accent-[#7162d9]" {...register('gender')} />
                    {gender}
                  </label>
                ))}
              </div>
              <ErrorMessage>{errors.gender?.message}</ErrorMessage>
            </fieldset>

            <div>
              <label htmlFor="certification" className="form-label">Bidang Sertifikasi</label>
              <select
                id="certification"
                aria-invalid={Boolean(errors.certification)}
                aria-describedby={errors.certification ? 'certification-error' : undefined}
                className="form-control"
                {...register('certification')}
              >
                <option value="">-- Pilih Bidang Ujian --</option>
                <option value="Frontend Web">Frontend Web</option>
                <option value="Backend API">Backend API</option>
                <option value="UI/UX Design">UI/UX Design</option>
              </select>
              <div id="certification-error"><ErrorMessage>{errors.certification?.message}</ErrorMessage></div>
            </div>

            <fieldset>
              <legend className="form-label">Tools yang Dikuasai</legend>
              <div className="mt-1 grid grid-cols-2 gap-y-1">
                {tools.map((tool) => (
                  <label key={tool} className="inline-flex cursor-pointer items-center gap-1.5 text-xs">
                    <input type="checkbox" value={tool} className="accent-[#7162d9]" {...register('selectedTools')} />
                    {tool}
                  </label>
                ))}
              </div>
              <ErrorMessage>{errors.selectedTools?.message}</ErrorMessage>
            </fieldset>

            <div>
              <label className="inline-flex cursor-pointer items-center gap-1.5 text-xs">
                <input type="checkbox" className="accent-[#7162d9]" {...register('rulesAccepted')} />
                Saya menyetujui tata tertib ujian sertifikasi IT
              </label>
              <ErrorMessage>{errors.rulesAccepted?.message}</ErrorMessage>
            </div>

            {isValid && (
              <button type="submit" className="w-full rounded-md bg-[#8b7cf6] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#7868e5] focus:outline-none focus:ring-2 focus:ring-[#b6adff] focus:ring-offset-2">
                Kirim Pendaftaran Ujian
              </button>
            )}
          </form>
        </section>

        {submitted && (
          <section aria-live="polite" className="mt-5 rounded-lg border border-[#dedede] bg-white p-5 shadow-sm sm:p-6">
            <h2 className="mb-4 text-base font-bold">Pendaftaran Berhasil</h2>
            <dl className="space-y-2 text-sm">
              <div><dt className="inline font-medium">Nama Lengkap: </dt><dd className="inline">{submitted.fullName}</dd></div>
              <div><dt className="inline font-medium">NIS: </dt><dd className="inline">{submitted.nis}</dd></div>
              <div><dt className="inline font-medium">Umur: </dt><dd className="inline">{submitted.age} tahun</dd></div>
              <div><dt className="inline font-medium">Jenis Kelamin: </dt><dd className="inline">{submitted.gender}</dd></div>
              <div><dt className="inline font-medium">Bidang Sertifikasi: </dt><dd className="inline">{submitted.certification}</dd></div>
              <div><dt className="inline font-medium">Tools: </dt><dd className="inline">{submitted.selectedTools.join(', ')}</dd></div>
            </dl>
          </section>
        )}
      </div>
    </main>
  )
}
